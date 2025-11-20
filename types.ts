export enum ViewState {
  PLAN = 'PLAN',
  ASSETS = 'ASSETS',
  CODE = 'CODE'
}

export interface GameConfig {
  title: string;
  topic: string;
  audience: string;
  visualStyle: string;
  genre: string;
}

export interface AssetRequest {
  name: string;
  description: string;
  type: 'character' | 'environment' | 'item';
}

export interface GeneratedAsset {
  id: string;
  name: string;
  imageUrl: string;
  prompt: string;
}

export interface CodeSnippet {
  title: string;
  language: 'dart';
  code: string;
  description: string;
}