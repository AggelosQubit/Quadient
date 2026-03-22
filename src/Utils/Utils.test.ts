import { isTermAlphaNum, canTermeBeConstructed } from "./Utils.js";


describe("Test isTermAlphaNum", () => {

    test(' #0 : empty string', () => {
        expect(isTermAlphaNum("")).toBeFalsy()
    })
    test(' #1 : True Alphanum', () => {
        expect(isTermAlphaNum("apaozjea654")).toBeTruthy()
    })
    test(' #2 : With  UpperCase characters', () => {
        expect(isTermAlphaNum("apaAozjea654")).toBeFalsy()
    })
    test(' #3 : With non-alphanum characters', () => {
        expect(isTermAlphaNum("apaozje@/a654")).toBeFalsy()
    })
    test(' #4 : only numbers', () => {
        expect(isTermAlphaNum("654")).toBeTruthy()
    })
    test(' #5 : only Characters', () => {
        expect(isTermAlphaNum("apaozje")).toBeTruthy()
    })
})


describe("Test canTermeBeConstructed", () => {

    test(' #0 : non Alphanum Term', () => {
        expect(canTermeBeConstructed("ezazea@eE", ["gros", "gras", "graisse"], 2)).toBeFalsy()
    })
    test(' #1 : non Alphanum Term in Choices', () => {
        expect(canTermeBeConstructed("gros", ["gros", "ezazea@eE", "graisse"], 2)).toBeFalsy()
    })
    test(' #2 : Empty Choices ', () => {
        expect(canTermeBeConstructed("gros", [], 2)).toBeFalsy()
    })
    test(' #3 : numberOfSuggestions inferior to 1 ', () => {
        expect(canTermeBeConstructed("gros", ["gros", "ezazea@eE", "graisse"], -1)).toBeFalsy()
    })
    test(' #4 : Well paremetered Call', () => {
        expect(canTermeBeConstructed("gros", ["gros", "gras", "graisse"], 2)).toBeTruthy()
    })
    test(' #5 : numberOfSuggestions > to the number of Choices', () => {
        expect(canTermeBeConstructed("gros", ["gros", "gras", "graisse"], 5)).toBeFalsy()
    })
})

