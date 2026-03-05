import * as RickAndMortyService from '../services/office.services';
import { Request, Response } from 'express';


export const getCharacters = async (req:Request, res:Response) => {
    try{
        const characters = await RickAndMortyService.getAllCharacters();
        res.json(characters);

    }catch(error){
        res.status(500).json({ 
        error: 'Error al obtener los personajes',
        details: error instanceof Error ? error.message : 'Unknown error'
    });
    }
}

export const getCharacterById = async (req:Request, res:Response) => {
    try{
        const {id} = req.params;
        const character = await RickAndMortyService.getCharacterById(Number(id));
        res.json(character);

    }catch(error){
        res.status(500).json({ 
            error: 'Error al obtener el personaje',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};

export const getEpisodes = async (req:Request, res:Response) => {
    try{
        const episodes = await RickAndMortyService.getAllEpisodes();
        res.json(episodes);

    }catch(error){
        res.status(500).json({ 
            error: 'Error al obtener episodios',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}

export const getLocations = async (req:Request, res:Response) => {
    try{
        const locations = await RickAndMortyService.getAllLocations();
        res.json(locations);

    }catch(error){
        res.status(500).json({ 
            error: 'Error al obtener ubicaciones',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}

