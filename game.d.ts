export declare const WORLD_SIZE = 512;
export declare const MAX_PLAYERS = 5;
export declare const MAX_VELOCITY = 6;
export declare const MAX_HEALTH = 20;
export declare const MAX_STAMINA = 100;
export declare const FRICTION = 0.9;
export declare const MAX_MOVE_SPEED = 2;
export declare const ERSION_RATE = 0.01;
export declare const STAMINA_DRAIN = 0.5;
export declare const STAMINA_REGEN = 0.2;
export type TileDamage = number;
export type Tiles = TileDamage[][];
export type Player = {
    x: number;
    y: number;
    vx: number;
    vy: number;
};
export type GameEvent = {
    type: "INPUT_JOYSTICK";
    player: Player;
    joystick: {
        vx: number;
        vy: number;
    };
} | {
    type: "DEATH";
    player: Player;
};
export declare function makeTiles(size?: number): Tiles;
export declare function tick(players: Player[], tiles: Tiles, events: GameEvent[], dt: number): GameEvent[];
