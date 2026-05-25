#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <random>
#include <ctime>

using namespace std;

class MemoryGame {
private:
    vector<string> cards;
    vector<bool> revealed;
    vector<bool> matched;
    int lives;
    int score;

public:
    MemoryGame() {
        resetGame();
    }

    void resetGame() {
        cards = {
            "img1","img1",
            "img2","img2",
            "img3","img3",
            "img4","img4",
            "img5","img5"
        };

        random_device rd;
        mt19937 g(rd());
        shuffle(cards.begin(), cards.end(), g);

        revealed.assign(10, false);
        matched.assign(10, false);

        lives = 3;
        score = 0;
    }

    bool flipCard(int index) {
        if (index < 0 || index >= 10) return false;
        if (matched[index]) return false;

        revealed[index] = true;
        return true;
    }

    bool checkMatch(int first, int second) {
        if (cards[first] == cards[second]) {
            matched[first] = true;
            matched[second] = true;
            score++;
            return true;
        } else {
            revealed[first] = false;
            revealed[second] = false;
            lives--;
            return false;
        }
    }

    int getLives() {
        return lives;
    }

    int getScore() {
        return score;
    }

    bool isGameOver() {
        return lives <= 0;
    }

    bool isWon() {
        return score == 5;
    }

    void displayStatus() {
        cout << "Lives: " << lives << endl;
        cout << "Score: " << score << "/5" << endl;

        if (isGameOver()) {
            cout << "GAME OVER! Restart the game.\n";
        }

        if (isWon()) {
            cout << "YOU WIN!\n";
        }
    }
};

int main() {
    MemoryGame game;

    int first, second;

    while (!game.isGameOver() && !game.isWon()) {
        game.displayStatus();

        cout << "Enter first card index: ";
        cin >> first;

        cout << "Enter second card index: ";
        cin >> second;

        game.flipCard(first);
        game.flipCard(second);

        if (game.checkMatch(first, second)) {
            cout << "Perfect Match!\n";
        } else {
            cout << "Wrong Match! Lost 1 life.\n";
        }

        cout << "------------------------\n";
    }

    game.displayStatus();

    return 0;
}