#include <iostream>
#include <vector>
#include <algorithm>
#include <ctime>
#include <conio.h>
#include <windows.h>
// #include "games.h"

using namespace std;

// Shuru me bina target ke sirf 5 emojis dikhane ke liye function
void showInitialGrid(vector<string> &grid) {
    system("cls");
    cout << "Look at the board carefully and memorize everything!\n";
    cout << "-------------------------------------\n\n";
    for(int j = 0; j < 5; j++) {
        cout << " " << grid[j] << "  ";
    }
    cout << "\n\n-------------------------------------\n";
}

// Main board function (Isme board hide hone ke baad target dikhega)
void printBoard(vector<string> &board, int cc, string target) {
    system("cls");
    cout << "A = Move Left | D = Move Right | E = Select\n";
    cout << "-------------------------------------\n";
    cout << "🎯 TARGET: [ " << target << " ]\n"; 
    cout << "-------------------------------------\n\n";

    for(int j = 0; j < 5; j++) {
        if(j == cc)
            cout << "[" << board[j] << "] "; // Cursor position
        else
            cout << " " << board[j] << "  ";
    }
    cout << endl;
}

bool memoryGame()
{
    system("chcp 65001"); // Emoji support ke liye

    // Wapas 5 bilkul unique emojis (No double occurrence)
    vector<string> grid = {"🍎", "🍌", "🍇", "🍉", "⭐"};

    srand(time(0));
    random_shuffle(grid.begin(), grid.end());

    // Shuru me saare 5 boxes ko hide karne ke liye
    vector<string> board(5, "⬜");

    // Computer ek random target choose karega
    string target = grid[rand() % 5];

    // ✅ 1. Pehle sirf 5 emojis dikhao (Bina target ke)
    showInitialGrid(grid);
    cout << "Hiding the board in 4 seconds...";
    Sleep(4000); // 4 seconds ka time yaad rakhne ke liye

    int cc = 0; // Cursor starting position
    bool gameWon = false;

    // Main Game Loop
    while(!gameWon) {
        // ✅ 2. Board chupne ke baad ab target show ho raha hai
        printBoard(board, cc, target);

        char ch = _getch();

        // Cursor movement controls (Ab 5 items ke hisab se max index 4 hai)
        if(ch == 'a' && cc > 0) cc--;
        else if(ch == 'd' && cc < 4) cc++;

        // Box select karna
        else if(ch == 'e') {
            board[cc] = grid[cc]; // Box ko open karo
            printBoard(board, cc, target);

            // Check karo ki sahi emoji dhunda ya nahi
            if(grid[cc] == target) {
                cout << "\n🎉 CORRECT! You found the " << target << "!\n";
                cout << "🏆 WINNER!!!\n";
                gameWon = true;
            } else {
                cout << "\n❌ Wrong one! Try again in 1 second...\n";
                Sleep(1000);
                board[cc] = "⬜"; // Galat hone par wapas hide kar do
            }
        }
    }

 return true;
}