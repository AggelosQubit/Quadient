import { ITerme } from '../Interfaces/ITerme.js';

export type DiffNTerm = {
    diffScore: number,
    choiceTerm: string
}

export class Terme implements ITerme {
    numberOfSuggestions: number;
    term: string;
    choices: string[];

    constructor(term: string, choices: string[], numberOfSuggestions: number) {
        this.term = term;
        this.choices = choices;
        this.numberOfSuggestions = numberOfSuggestions;
    }

    GetDifferenceScore(src: string, dest: string): number {
        if (src.length > dest.length) return Number.MAX_VALUE;

        let diff = Number.MAX_VALUE;
        let currentDiff = 0;

        let nextIndexOf = dest.indexOf(src.at(0)!) //! canTermeBeConstructed doesnt allow for empty string term at(0) always return a string
        if (nextIndexOf === -1) return Number.MAX_VALUE;

        let nbofCharToCheck = src.length;

        while (nextIndexOf !== -1) {
            for (let i = 0; i < src.length; i++) {
                if (src.at(i) !== dest.at(nextIndexOf + i)) {
                    currentDiff += 1;
                }
            }
            if (diff > currentDiff) diff = currentDiff;
            currentDiff = 0;
            nextIndexOf = dest.indexOf(src.at(0)!, nextIndexOf + 1)
        }


        return diff;
    };


    CompareDiffNTerm(a: DiffNTerm, b: DiffNTerm) {
        if (a.diffScore < b.diffScore) {
            return -1
        } else if (a.diffScore === b.diffScore) {

            if (a.choiceTerm.length < b.choiceTerm.length) {
                return -1;
            } else if (a.choiceTerm.length === b.choiceTerm.length) {
                return a.choiceTerm.localeCompare(b.choiceTerm);
            } else { return 1; }
        } else { return 1; }
    }

    GetSuggestions(term: string, choices: string[], numberOfSuggestions: number): string[] {
        let choicesToReturn: string[] = [];
        let ChoicesDiff: DiffNTerm[] = new Array();

        for (let i = 0; i < choices.length; i++) {
            ChoicesDiff[i] = {
                diffScore: this.GetDifferenceScore(term, choices[i]),
                choiceTerm: choices[i]
            }
        }
        ChoicesDiff.sort((a, b) => this.CompareDiffNTerm(a, b))

        for (let i = 0; i < numberOfSuggestions; i++) {
            choicesToReturn[i] = ChoicesDiff[i].choiceTerm;
        }
        return choicesToReturn;
    }
}

