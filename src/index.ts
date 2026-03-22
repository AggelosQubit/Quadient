import { Terme } from "./classes/Terme.js";
import { canTermeBeConstructed } from "./Utils/Utils.js";

const choices = ["gros", "gras", "graisse", "agressif", "go", "ros", "gro"];
const term = "gros";
const numberOfSuggestions = 2;


if (canTermeBeConstructed(term, choices, numberOfSuggestions)) {
    let instancedTerm = new Terme(term, choices, numberOfSuggestions);
    console.table(instancedTerm.GetSuggestions(term, choices, numberOfSuggestions))
} else {
    console.log("Veuillez Remplir Correctement les données")
}