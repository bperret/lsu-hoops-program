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
R={ # team: (AdjOE, AdjDE, adjt) from the Torvik file, retrieved Dec. 21, 2026 (includes Dec. 20 games)
"LSU":(122.90,98.71,71.02),"Louisiana":(97.94,106.01,63.90),"Washington State":(108.22,108.39,66.40),
"South Carolina":(111.41,99.73,66.56),"Alabama":(122.60,102.39,74.01),"Tennessee":(117.34,96.68,66.10),"Kentucky":(120.24,101.88,66.83),
"Texas A&M":(118.18,99.16,75.75),"Texas":(120.46,96.10,70.43),"Auburn":(118.14,98.22,68.04),"Arkansas":(119.49,100.77,67.42),
"Georgia":(117.15,101.73,68.24),"Vanderbilt":(121.53,94.31,69.22),"Ole Miss":(117.92,94.26,68.43),"Oklahoma":(113.14,101.40,66.19),
"Florida":(125.83,99.38,66.32),"Mississippi State":(116.05,101.36,68.07),"Missouri":(117.30,101.88,67.92)}
GAMES = [("Louisiana", "H"), ("Washington State", "H"), ("South Carolina", "H"), ("Alabama", "A"), ("Tennessee", "H"), ("Kentucky", "A"), ("Texas A&M", "A"), ("Texas", "H"), ("Auburn", "H"), ("Arkansas", "A"), ("Georgia", "A"), ("Vanderbilt", "H"), ("Ole Miss", "H"), ("Oklahoma", "A"), ("Florida", "H"), ("Mississippi State", "A"), ("Auburn", "A"), ("Texas A&M", "H"), ("Arkansas", "H"), ("Missouri", "A")]  # (opponent, "H"/"A"/"N") for every game not yet played, in order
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
