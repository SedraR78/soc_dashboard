import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Reports } from './Reports';

// Mock de react-router-dom pour le bouton retour
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
}));

describe('🧪 Tests officiels de la page Reports', () => {

  test("1. La page doit afficher le titre des rapports et la barre de recherche", () => {
    // ARRANGE
    render(<Reports />);
    
    // ACT & ASSERT
    const pageTitle = screen.getByText(/Security Incident Reports/i);
    const searchInput = screen.getByPlaceholderText(/Search by ID or Title.../i);

    expect(pageTitle).toBeInTheDocument();
    expect(searchInput).toBeInTheDocument();
  });

  test("2. La liste doit filtrer dynamiquement les lignes du tableau lors de la recherche", () => {
    // ARRANGE
    render(<Reports />);
    
    // On s'assure que deux rapports distincts sont présents initialement
    expect(screen.getByText('Brute Force SSH Detecté')).toBeInTheDocument();
    expect(screen.getByText('Tentative SQL Injection')).toBeInTheDocument();

    // ACT - Simulation d'une recherche filtrante pour le SSH uniquement
    const searchInput = screen.getByPlaceholderText(/Search by ID or Title.../i);
    fireEvent.change(searchInput, { target: { value: 'SSH' } });

    // ASSERT - Le rapport SSH doit rester, le SQL Injection doit disparaître
    expect(screen.getByText('Brute Force SSH Detecté')).toBeInTheDocument();
    expect(screen.queryByText('Tentative SQL Injection')).not.toBeInTheDocument();
  });

});