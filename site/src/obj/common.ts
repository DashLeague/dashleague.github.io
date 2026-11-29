export enum Gamemode{
    None,
    Unknown, // 1
    Payload, // 2
    Domination, // 3
    ControlPoint, // 4
    DoubleControlPoint // 5
}

export function SecondsToStamp(totalSeconds:number): string {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.round(totalSeconds % 60);

    // Pad with leading zeros to maintain HH:MM:SS format
    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
}

export const MapNames: Record<string, string> = {
"unknown"      : "Unknown",
"pay_canyon"   : "Payload Canyon",
"dom_waterway" : "Domination Waterway",
"pay_launchpad": "Payload Launchpad",
"cp_stadium"   : "Control Point Stadium",
"dom_quarry"   : "Domination Quarry",
"pay_abyss"    : "Payload Abyss",
"dom_volcano"  : "Domination Volcano"
}