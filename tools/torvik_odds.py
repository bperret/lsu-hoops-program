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
R={ # team: (AdjOE, AdjDE, adjt) from the Torvik file, retrieved Dec. 14, 2026 (includes Dec. 13 games)
"LSU":(120.28,97.78,70.08),"High Point":(113.93,98.66,69.72),"Louisiana":(97.73,107.08,64.72),"Washington State":(109.19,107.75,65.95),
"South Carolina":(111.21,99.48,66.81),"Alabama":(121.05,101.17,73.71),"Tennessee":(116.85,97.00,67.20),"Kentucky":(117.74,101.50,65.92),
"Texas A&M":(117.36,96.50,77.58),"Texas":(119.76,94.99,70.33),"Auburn":(118.18,97.15,67.66),"Arkansas":(119.42,100.53,67.38),
"Georgia":(116.90,100.72,69.02),"Vanderbilt":(120.69,93.12,69.25),"Ole Miss":(115.14,93.04,69.38),"Oklahoma":(111.19,100.52,66.44),
"Florida":(124.43,97.42,65.92),"Mississippi State":(114.32,100.49,67.54),"Missouri":(117.26,100.04,67.86)}
GAMES = [("High Point", "H"), ("Louisiana", "H"), ("Washington State", "H"), ("South Carolina", "H"), ("Alabama", "A"), ("Tennessee", "H"), ("Kentucky", "A"), ("Texas A&M", "A"), ("Texas", "H"), ("Auburn", "H"), ("Arkansas", "A"), ("Georgia", "A"), ("Vanderbilt", "H"), ("Ole Miss", "H"), ("Oklahoma", "A"), ("Florida", "H"), ("Mississippi State", "A"), ("Auburn", "A"), ("Texas A&M", "H"), ("Arkansas", "H"), ("Missouri", "A")]  # (opponent, "H"/"A"/"N") for every game not yet played, in order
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
