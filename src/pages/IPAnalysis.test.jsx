import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
// RÈGLE : On fait un import nommé avec { IPAnalysisPage } car c'est ainsi qu'il est exporté dans ton fichier
import { IPAnalysisPage } from './IPAnalysis';

// 1. MOCK de react-router-dom pour useNavigate
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
}));

// 2. MOCK d'axios pour éviter que le test ne tente de contacter le serveur d'Isma
jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve({ data: {} })),
}));

describe('🌐 Tests officiels de la page IPAnalysisPage', () => {

  test("1. La page doit afficher le titre principal et le bouton de retour", () => {
    // ARRANGE
    render(<IPAnalysisPage />);
    
    // ACT & ASSERT
    const title = screen.getByText(/IP Analysis & Geolocation/i);
    const backButton = screen.getByText(/Back to Dashboard/i);
    
    expect(title).toBeInTheDocument();
    expect(backButton).toBeInTheDocument();
  });

  test("2. La page doit charger les adresses IP des attaquants par défaut", () => {
    // ARRANGE
    render(<IPAnalysisPage />);
    
    // ACT & ASSERT (On vérifie la présence d'une IP de la liste)
    const attackerIp = screen.getByText('203.0.113.42');
    expect(attackerIp).toBeInTheDocument();
  });

  test("3. Le champ de recherche manuelle doit accepter la saisie d'une IP", () => {
    // ARRANGE
    render(<IPAnalysisPage />);
    const input = screen.getByPlaceholderText(/Enter IP address.../i);
    
    // ACT - Simulation du changement de valeur
    fireEvent.change(input, { target: { value: '8.8.8.8' } });
    
    // ASSERT
    expect(input).toHaveValue('8.8.8.8');
  });

});