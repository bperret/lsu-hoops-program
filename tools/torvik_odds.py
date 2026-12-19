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
R={ # team: (AdjOE, AdjDE, adjt) from the Torvik file, retrieved Dec. 19, 2026 (includes Dec. 18 games)
"LSU":(122.63,98.31,70.68),"Louisiana":(97.24,106.67,63.85),"Washington State":(109.81,108.67,65.93),
"South Carolina":(110.29,99.66,66.90),"Alabama":(122.39,102.27,73.80),"Tennessee":(117.64,97.22,66.53),"Kentucky":(118.52,102.10,66.07),
"Texas A&M":(118.25,98.80,76.18),"Texas":(120.23,95.81,70.27),"Auburn":(119.42,97.55,67.99),"Arkansas":(120.15,101.16,67.30),
"Georgia":(117.47,101.88,68.61),"Vanderbilt":(121.41,94.10,69.18),"Ole Miss":(116.55,94.26,68.93),"Oklahoma":(112.97,101.29,66.22),
"Florida":(125.73,99.34,66.05),"Mississippi State":(115.18,100.78,67.07),"Missouri":(116.50,101.52,67.66)}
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
