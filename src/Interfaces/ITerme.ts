export interface ITerme {
    numberOfSuggestions: number;
    term: string;
    choices: string[];

    GetSuggestions(term: string, choices: string[], numberOfSuggestions: number): string[];

    GetDifferenceScore(dest: string, src: string): number;
}