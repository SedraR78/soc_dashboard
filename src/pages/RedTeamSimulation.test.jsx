import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { RedTeamSimulation } from './RedTeamSimulation';

// Mock de react-router-dom pour le bouton retour
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
}));

describe('🧪 Tests officiels de la page RedTeamSimulation', () => {

  test("1. La page doit afficher le titre hacker et le champ d'IP par défaut", () => {
    // ARRANGE
    render(<RedTeamSimulation />);
    
    // ACT & ASSERT
    const mainTitle = screen.getByText(/Red Team Attack Simulation/i);
    const inputIp = screen.getByPlaceholderText(/Ex: 203.0.113.42/i);

    expect(mainTitle).toBeInTheDocument();
    expect(inputIp).toHaveValue('203.0.113.42');
  });

  test("2. Cliquer sur un bouton de simulation doit ajouter des logs dans la console", () => {
    // ARRANGE
    render(<RedTeamSimulation />);
    
    // Au début, ce texte de log n'existe pas encore
    expect(screen.queryByText(/LANCEMENT : Nmap Port Scan/i)).not.toBeInTheDocument();

    // ACT - Recherche du premier bouton et simulation du clic
    const launchButtons = screen.getAllByText(/LANCER LA SIMULATION/i);
    fireEvent.click(launchButtons[0]); // Clique sur le premier bouton (Nmap)

    // ASSERT - Vérifie que le log de lancement apparaît bien à l'écran
    const logOutput = screen.getByText(/LANCEMENT : Nmap Port Scan/i);
    expect(logOutput).toBeInTheDocument();
  });

});