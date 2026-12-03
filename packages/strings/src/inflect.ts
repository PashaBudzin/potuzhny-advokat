import * as shevchenko from "shevchenko";

const SEP = " ";

function parseAnthroponym(fullname: string) {
    const [familyName = "", givenName = "", patronymicName] = fullname.trim().split(/\s+/);
    return {
        familyName,
        givenName,
        patronymicName,
    };
}

function formatAnthroponym(res: {
    familyName: string;
    givenName: string;
    patronymicName?: string;
}) {
    return [res.familyName, res.givenName, res.patronymicName].filter(Boolean).join(SEP);
}

async function inflect(fullname: string, method: typeof shevchenko.inGenitive) {
    const anthroponym = parseAnthroponym(fullname);
    const gender = await shevchenko.detectGender(anthroponym);
    if (!gender) return null;
    const res = await method({ gender, ...anthroponym });
    return formatAnthroponym(res);
}

export async function toGenitive(fullname: string) {
    return inflect(fullname, shevchenko.inGenitive);
}

export async function toInstrumental(fullname: string) {
    return inflect(fullname, shevchenko.inAblative);
}

export async function toAccusative(fullname: string) {
    return inflect(fullname, shevchenko.inAccusative);
}
