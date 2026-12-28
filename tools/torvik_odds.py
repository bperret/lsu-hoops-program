"""Win chances from Bart Torvik's free ratings file, for LSU's remaining games.

Torvik's own game predictions need a browser. His full ratings table is a plain
CSV that WebFetch can read: https://barttorvik.com/2027_team_results.csv
Columns used: adjoe (5th), adjde (7th), adjt (last). Put each opponent's three
numbers in R, and the Division I averages of adjoe and adjt in AVG_O and AVG_T.

Method: possessions = tempo_a * tempo_b / AVG_T; points = AdjO * opp AdjD
/ AVG_O * possessions / 100; home team +1.6, away team -1.6; win chance =
normal CDF(margin / 11). Checked against Torvik's own Dec. 3 game numbers:
most land within a few points.

Usage: python3 tools/torvik_odds.py  -> prints one line per remaining game.
"""
import math
AVG_O, AVG_T, HCA, SD = 107.11, 68.32, 3.2, 11.0  # Division I averages from the Dec. 7 file (363 of 365 teams); they move by hundredths a week
ME = "LSU"
R={ # team: (AdjOE, AdjDE, adjt) from the Torvik file, retrieved Dec. 26, 2026 (includes Dec. 22 and 23 games); checked Dec. 28, no change
"LSU":(123.51,100.25,70.53),"Washington State":(107.54,107.50,66.26),
"South Carolina":(112.09,100.00,66.69),"Alabama":(121.83,102.47,74.06),"Tennessee":(117.52,96.72,66.16),"Kentucky":(119.91,102.13,67.00),
"Texas A&M":(118.15,99.34,75.84),"Texas":(121.25,96.11,70.71),"Auburn":(118.08,98.16,68.18),"Arkansas":(119.39,100.36,67.48),
"Georgia":(117.26,101.74,68.63),"Vanderbilt":(121.16,94.13,70.03),"Ole Miss":(118.27,94.34,68.19),"Oklahoma":(112.20,101.27,65.87),
"Florida":(126.05,99.37,66.67),"Mississippi State":(116.36,101.47,68.34),"Missouri":(116.91,101.53,67.63)}
GAMES = [("Washington State", "H"), ("South Carolina", "H"), ("Alabama", "A"), ("Tennessee", "H"), ("Kentucky", "A"), ("Texas A&M", "A"), ("Texas", "H"), ("Auburn", "H"), ("Arkansas", "A"), ("Georgia", "A"), ("Vanderbilt", "H"), ("Ole Miss", "H"), ("Oklahoma", "A"), ("Florida", "H"), ("Mississippi State", "A"), ("Auburn", "A"), ("Texas A&M", "H"), ("Arkansas", "H"), ("Missouri", "A")]  # (opponent, "H"/"A"/"N") for every game not yet played, in order
def phi(x): return 0.5 * (1 + math.erf(x / math.sqrt(2)))
def game(opp, loc):
    a, b = R[ME], R[opp]
    poss = a[2] * b[2] / AVG_T
    pa = a[0] * b[1] / AVG_O * poss / 100
    pb = b[0] * a[1] / AVG_O * poss / 100
    e = {"H": HCA / 2, "A": -HCA / 2, "N": 0}[loc]
    pa, pb = pa + e, pb - e
    return round(100 * phi((pa - pb) / SD)), round(pa), round(pb)
if __name__ == "__main__":
    tot = 0
    for opp, loc in GAMES:
        wp, x, y = game(opp, loc); tot += wp / 100
        print(f"{opp:18} {loc}  {wp}%  {x}-{y}")
    print(f"Expected wins in remaining games: {tot:.2f}")
