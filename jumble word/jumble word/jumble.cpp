#include <iostream>
#include <algorithm>
#include <ctime>
#include <cstdlib>
#include "games.h"

using namespace std;

bool jumbleGame() {

    string words[] = {

        "dungeon",
        "monster",
        "treasure",
        "wizard",
        "guardian",
        "shadow",
        "inferno",
        "dragon",
        "crystal",
        "labyrinth"
    };

    srand(time(0));

    cout << "\n=================================\n";
    cout << "         DUNGEON JUMBLE\n";
    cout << "=================================\n";

    int index = rand() % 10;

    string word = words[index];
    string jumble = word;

    random_shuffle(jumble.begin(), jumble.end());

    /* Prevent same arrangement */

    while(jumble == word) {

        random_shuffle(jumble.begin(), jumble.end());
    }

    string guess;

    int chances = 3;

    cout << "\nUnscramble the dungeon word:\n";
    cout << "\n>>> " << jumble << endl;

    while(chances > 0) {

        cout << "\nEnter your guess: ";
        cin >> guess;

        /* Convert input to lowercase */

        transform(guess.begin(),
                  guess.end(),
                  guess.begin(),
                  ::tolower);

        if(guess == word) {

            cout << "\n=================================\n";
            cout << "        CORRECT ANSWER!\n";
            cout << "=================================\n";

            cout << "\nYou solved the dungeon word!\n";

            return true;
        }

        chances--;

        if(chances > 0) {

            cout << "\nWrong Guess!";
            cout << "\nChances Left: "
                 << chances << endl;
        }
    }

    cout << "\n=================================\n";
    cout << "           GAME OVER\n";
    cout << "=================================\n";

    cout << "\nCorrect Word Was: "
         << word << endl;

    return false;
}