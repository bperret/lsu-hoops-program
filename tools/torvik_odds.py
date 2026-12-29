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
R={ # team: (AdjOE, AdjDE, adjt) from the Torvik file, retrieved Dec. 29, 2026 (includes Dec. 28 games)
"LSU":(123.25,99.80,70.85),"South Carolina":(112.24,100.08,66.75),"Alabama":(121.89,102.56,74.08),"Tennessee":(117.68,96.85,66.17),
"Kentucky":(119.38,102.33,66.71),"Texas A&M":(118.23,99.45,75.90),"Texas":(121.35,96.22,70.73),"Auburn":(118.20,98.29,68.18),
"Arkansas":(119.43,100.44,67.49),"Georgia":(117.34,101.80,68.67),"Vanderbilt":(121.24,94.26,70.06),"Ole Miss":(118.30,94.07,68.55),
"Oklahoma":(112.00,101.54,65.51),"Florida":(126.14,99.50,66.69),"Mississippi State":(116.70,101.64,68.31),"Missouri":(116.96,101.65,67.65)}
GAMES = [("South Carolina", "H"), ("Alabama", "A"), ("Tennessee", "H"), ("Kentucky", "A"), ("Texas A&M", "A"), ("Texas", "H"), ("Auburn", "H"), ("Arkansas", "A"), ("Georgia", "A"), ("Vanderbilt", "H"), ("Ole Miss", "H"), ("Oklahoma", "A"), ("Florida", "H"), ("Mississippi State", "A"), ("Auburn", "A"), ("Texas A&M", "H"), ("Arkansas", "H"), ("Missouri", "A")]  # (opponent, "H"/"A"/"N") for every game not yet played, in order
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
