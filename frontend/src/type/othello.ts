export type Player = 'first' | 'second';

export type StoneType = '黒' | '白';

export interface Stone {
    type: StoneType;
    player: Player;
}

export type Square = Stone | null;

export type BoardState = Square[][]