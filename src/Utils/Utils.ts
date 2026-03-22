
export function canTermeBeConstructed(term: string, choices: string[], numberOfSuggestions: number): Boolean {
    if (numberOfSuggestions < 1) return false;
    if (!isTermAlphaNum(term)) return false;
    if (choices.length === 0) return false;
    if (numberOfSuggestions > choices.length) return false;
    if (choices.filter((term) => isTermAlphaNum(term)).length !== choices.length) return false;
    return true;
}
export function isTermAlphaNum(term: string): Boolean {
    let reg = new RegExp("^[a-z0-9]+$")
    return reg.test(term);
}