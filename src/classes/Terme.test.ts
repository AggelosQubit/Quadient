import { Terme, DiffNTerm } from "./Terme.js"

describe('Test the Class constructor', () => {
    test("is term affected", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.term).toStrictEqual("gros")
    })
    test("Are choices Affected", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.choices).toStrictEqual(["gros", "gras", "graisse"])
    })
    test("is numberOfSuggestions Affected", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.numberOfSuggestions).toStrictEqual(2)
    })
})


describe('TestGetDifferenceScore', () => {
    test("#1 : gros= 0 différence ?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "gros")).toBe(0)
    })
    test("#2 : gras= 1 différence?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "gras")).toBe(1)
    })
    test("#3 : graisse= 2 différences?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "graisse")).toBe(2)
    })
    test("#4 : agressif= 1 différence  ?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "agressif")).toBe(1)
    })
    test("#5 : go = pas du tout similaire (pas assez de lettres) ?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "go")).toBe(Number.MAX_VALUE)
    })
    test("#6 : ros = pas du tout similaire (pas assez de lettres) ?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "ros")).toBe(Number.MAX_VALUE)
    })
    test("#7 : gro = pas du tout similaire (pas assez de lettres)?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "gro")).toBe(Number.MAX_VALUE)
    })
    test("#8 : araagigrosrososs = 0 différence?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "araagigrosrososs")).toBe(0)
    })
    test("#9 : zzzz no match = pas du tout similaire?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "zzzz")).toBe(Number.MAX_VALUE)
    })
    test("#10 : agrosgreaee = 0 différence?", () => {
        let testTerm = new Terme("gros", ["gros", "gras", "graisse"], 2)
        expect(testTerm.GetDifferenceScore("gros", "agrosgreaee")).toBe(0)
    })
})


describe('Test the CompareDiffNTerm function', () => {

    /** src: (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
     *  A negative value indicates that a should come before b.
        A positive value indicates that a should come after b.
        Zero or NaN indicates that a and b are considered equal.
     * **/

    const choices = ["go", "graisse", "agressif", "gros", "gras", "ros", "gro"];
    let testTerm = new Terme("gros", choices, 2)
    let ChoicesDiff: DiffNTerm[] = new Array();
    ChoicesDiff = [
        { diffScore: Number.MAX_VALUE, choiceTerm: "go" },      //#0
        { diffScore: 2, choiceTerm: "graisse" },                //#1
        { diffScore: 1, choiceTerm: "agressif" },               //#2
        { diffScore: 0, choiceTerm: "gros" },                   //#3
        { diffScore: 1, choiceTerm: "gras" },                   //#4
        { diffScore: Number.MAX_VALUE, choiceTerm: "ros" },     //#5
        { diffScore: Number.MAX_VALUE, choiceTerm: "gro" },     //#6
    ]


    test('#1 : a < b', () => {
        expect(testTerm.CompareDiffNTerm(ChoicesDiff[3], ChoicesDiff[1])).toBe(-1)
    })

    test('#2 : a > b', () => {
        expect(testTerm.CompareDiffNTerm(ChoicesDiff[0], ChoicesDiff[1])).toBe(1)
    })


    test('#3 : a === b where a.term.length < b.term.length', () => {
        expect(testTerm.CompareDiffNTerm(ChoicesDiff[4], ChoicesDiff[2])).toBe(-1)
    })
    test('#4 : a === b where a.term.length > b.term.length', () => {
        expect(testTerm.CompareDiffNTerm(ChoicesDiff[2], ChoicesDiff[4])).toBe(1)
    })
    /* src : (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare)
        Negative when the referenceStr occurs before compareString
        Positive when the referenceStr occurs after compareString
        Returns 0 if they are equivalent    
    */
    test('#5 : a === ' +
        ' WHERE a.term.length === b.term.length ' +
        '   AND a comes before b in alphabetical order', () => {
            expect(testTerm.CompareDiffNTerm(ChoicesDiff[6], ChoicesDiff[5])).toBe(-1)
        })
    test('#6 : a === ' +
        ' WHERE a.term.length === b.term.length ' +
        '   AND a comes after b in alphabetical order', () => {
            expect(testTerm.CompareDiffNTerm(ChoicesDiff[5], ChoicesDiff[6])).toBe(1)
        })

    test('#7 : a === ' +
        ' WHERE a.term.length === b.term.length ' +
        '   AND a and b in alphabetical order are the same', () => {
            expect(testTerm.CompareDiffNTerm(ChoicesDiff[5], ChoicesDiff[5])).toBe(0)
        })
})



describe('Test the GetSuggestions function', () => {

    const choices = ["go", "graisse", "agressif", "gros", "gras", "ros", "gro"];
    const term = "gros";
    let testTerm = new Terme("gros", choices, 2)
    /*
    let ChoicesDiff: DiffNTerm[] = new Array();
    ChoicesDiff = [
        { diffScore: Number.MAX_VALUE, choiceTerm: "go" },      //#0
        { diffScore: 2, choiceTerm: "graisse" },                //#1
        { diffScore: 1, choiceTerm: "agressif" },               //#2
        { diffScore: 0, choiceTerm: "gros" },                   //#3
        { diffScore: 1, choiceTerm: "gras" },                   //#4
        { diffScore: Number.MAX_VALUE, choiceTerm: "ros" },     //#5
        { diffScore: Number.MAX_VALUE, choiceTerm: "gro" },     //#6
    ]*/

    test('#1 : GetSuggestions Initial Case', () => {
        expect(testTerm.GetSuggestions(term, choices, 2)).toStrictEqual(["gros", "gras"])
    })
    test('#2 : GetSuggestions Initial Case', () => {
        expect(testTerm.GetSuggestions(term, choices, 1)).toStrictEqual(["gros"])
    })
    test('#2 : GetSuggestions Initial Case', () => {
        expect(testTerm.GetSuggestions(term, choices, 7)).toStrictEqual(["gros", "gras", "agressif", "graisse", "go", "gro", "ros"])
    })

})