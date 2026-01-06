import { api } from "encore.dev/api";


export interface Note {
    id: number;
    title: string;
    content: string;
}


export interface NoteParams {
    title: string;
    content: string;
}


export interface ListResponse {
    notes: Note[];
}



let notes: Note[] = [];
let nextId = 1;



// Add a new note.
export const add = api(
    { expose: true, method: "POST", path: "/notes" },
    async (params: NoteParams): Promise<Note> => {
        const note: Note = { id: nextId++, ...params };
        notes.push(note);
        return note;
    }
);

// Get a note by id.
export const getid = api(
    { expose: true, method: "GET", path: "/notes/:id" },
    async ({ id }: { id: number }): Promise<Note> => {
        const note = notes.find(n => n.id === id);
        return note ?? Promise.reject(new Error("note not found"));
    }
);

// Update a note by id.
export const update = api(
    { expose: true, method: "PUT", path: "/notes/:id" },
    async (
        { id, title, content }: { id: number; title: string; content: string }
    ): Promise<Note> => {
        const note = notes.find(n => n.id === id);
        if (!note) {
            return Promise.reject(new Error("note not found"));
        }

        note.title = title;
        note.content = content;
        return note;
    }
);

// Delete a note by id.
export const del = api(
    { expose: true, method: "DELETE", path: "/notes/:id" },
    async ({ id }: { id: number }): Promise<void> => {
        notes = notes.filter(n => n.id !== id);
    }
);

// List all notes.
export const list = api(
    { expose: true, method: "GET", path: "/notes" },
    async (): Promise<ListResponse> => {
        return { notes };
    }
);
