<?php

namespace App\Support;

/**
 * Формула уровней совпадает с Frontend: XP(n) = 75 * (n - 1) * n.
 * Backend остаётся источником правды, клиент только отображает.
 */
class Levels
{
    public static function xpForLevel(int $level): int
    {
        if ($level <= 1) {
            return 0;
        }

        return (int) round(75 * ($level - 1) * $level);
    }

    public static function levelForXp(int $xp): int
    {
        $level = 1;
        while ($level < 99 && $xp >= self::xpForLevel($level + 1)) {
            $level++;
        }

        return $level;
    }
}
