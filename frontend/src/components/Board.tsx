import { useState } from "react";
import type { BoardState, Player, StoneType } from "../type/othello"

export function Board() {
    const stone = (type: StoneType, player: Player) => ({ type, player });

    const initialBoard: BoardState = [
        Array(8).fill(null),
        Array(8).fill(null),
        Array(8).fill(null),
        [null, null, null, stone("黒", "first"), stone("白", "second"), null, null, null],
        [null, null, null, stone("白", "second"), stone("黒", "first"), null, null, null],
        Array(8).fill(null),
        Array(8).fill(null),
        Array(8).fill(null),
    ]

    const [initBoard, setInitBoard] = useState(initialBoard);
    const [currentPlayer, setCurrentPlayer] = useState<Player>("first");

    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 1],
        [1, -1], [1, 0], [1, 1]
    ]

    function flipStones(board: BoardState, r: number, c: number, player: Player) {
        const flipped: [number, number][] = [];
        const myType = player === "first" ? "黒" : "白";
        const oppType = player === "first" ? "白" : "黒";

        for (const [dx, dy] of directions) {
            let x = r + dx;
            let y = c + dy;
            const toFlip: [number, number][] = [];

            // 相手の石をたどる処理
            while (x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y]?.type === oppType) {
                toFlip.push([x, y]);
                x += dx;
                y += dy;
            }

            // 自分の石で挟めていたら裏返す対象に追加
            if (x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y]?.type === myType && toFlip.length > 0) {
                flipped.push(...toFlip);
            }
        }
        // 裏返し処理
        flipped.forEach(([x, y]) => {
            board[x][y] = { type: myType, player };
        });

        return flipped;
    }

    const handleClick = (r: number, c: number) => {
        if (initBoard[r][c] !== null) return; // すでに石があったら処理しない

        const newBoard = structuredClone(initBoard); // 最初の盤面のコピー
        const flipped = flipStones(newBoard, r, c, currentPlayer);

        if (flipped.length > 0) {
            // 石を置く
            newBoard[r][c] = stone(currentPlayer === "first" ? "黒" : "白", currentPlayer);
            setInitBoard(newBoard);

            // 置くプレイヤーを変更
            setCurrentPlayer(currentPlayer === "first" ? "second" : "first")
        }

    }

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">
                現在の手番：{currentPlayer === "first" ? "黒（先手）" : "白（後手）"}
            </h2>

            {initBoard.map((row, r) => (
                <div key={r} className="flex">
                    {row.map((cell, c) => (
                        <div
                            key={c}
                            className={`w-12 h-12 bg-green-600 border border-brack flex items-center justify-center text-lg font-bold cursor-pointer 
                                : ''
                                }`}
                            onClick={() => handleClick(r, c)}
                        >
                            {cell ? (
                                <div
                                    className={`w-8 h-8 rounded-full border`}
                                    style={{ backgroundColor: cell.type === "黒" ? "#000" : "#fff" }}
                                    aria-label={cell.type}
                                />
                            ) : null}
                        </div>
                    ))
                    }
                </div>
            ))}
        </div>
    )
}