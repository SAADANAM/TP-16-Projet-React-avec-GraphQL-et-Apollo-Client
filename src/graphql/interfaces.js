import { TypeCompte, TypeTransaction } from './types';

// Interface definition for Account entity
export interface Compte {
  id: string;
  solde: number;
  dateCreation: string;
  type: typeof TypeCompte[keyof typeof TypeCompte];
}

// Interface definition for Transaction entity
export interface Transaction {
  id: string;
  type: typeof TypeTransaction[keyof typeof TypeTransaction];
  montant: number;
  date: string;
  compte: Compte;
}

// Interface for account balance statistics
export interface SoldeStats {
  count: number;
  sum: number;
  average: number;
}

// Interface for transaction statistics
export interface TransactionStats {
  count: number;
  sumDepots: number;
  sumRetraits: number;
}

// DTO for Account creation request
export interface CompteRequest {
  solde: number;
  type: typeof TypeCompte[keyof typeof TypeCompte];
}

// DTO for Transaction creation request
export interface TransactionRequest {
  type: typeof TypeTransaction[keyof typeof TypeTransaction];
  montant: number;
  compteId: string;
}