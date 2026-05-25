// =========================
// game.cpp
// =========================

#include <iostream>
#include <cstdlib>
#include <ctime>

using namespace std;

int main()
{
    srand(time(0));

    int lives = 3;
    int timer = 30;

    cout << "===== TEST YOUR LUCK =====" << endl;

    while (lives > 0 && timer > 0)
    {
        int choice;

        cout << "\nChoose Chest (1-3): ";
        cin >> choice;

        int winning = rand() % 3 + 1;

        if (choice == winning)
        {
            cout << "\nYOU WON!" << endl;
        }
        else
        {
            lives--;

            // Increase timer by 20 seconds
            timer += 20;

            cout << "\nWRONG CHEST!" << endl;
            cout << "Penalty: +20 seconds added!" << endl;

            cout << "Lives Left: "
                 << lives << endl;
        }

        // Normal timer decrease
        timer -= 5;

        cout << "Time Left: "
             << timer << " sec" << endl;
    }

    if (lives == 0)
    {
        cout << "\nGAME OVER" << endl;
    }
    else
    {
        cout << "\nTIME UP" << endl;
    }

    return 0;
}