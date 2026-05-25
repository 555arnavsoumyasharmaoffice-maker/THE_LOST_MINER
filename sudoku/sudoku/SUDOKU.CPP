#include <iostream>
#include <vector>
#include <algorithm>
#include <ctime>
#include <conio.h>
#include "games.h"
#include <windows.h> // Emojis aur UTF-8 ke liye zaroori hai
using namespace std;

#define N 9

// COLORS
#define RESET   "\033[0m"
#define RED     "\033[31m"
#define GREEN   "\033[32m"
#define YELLOW  "\033[33m"
#define PURPLE  "\033[35m" // Naya purple color add kiya

bool revealColors = false; // Initially hidden colors

// PRINT GRID (Original grid bhi pass kiya hai taaki pata chale kaunsa cell aapne bhara hai)
void printGrid(int user[9][9], int original[9][9], int solution[9][9], int curR, int curC) {

    cout << "\n    1 2 3   4 5 6   7 8 9\n";

    for(int i = 0; i < 9; i++) {

        if(i % 3 == 0)
            cout << "    +-------+-------+-------+\n";

        cout << " " << i + 1 << "  | ";

        for(int j = 0; j < 9; j++) {

            string val;

            if(user[i][j] == 0) {
                val = ".";
            } else if (!revealColors) {
                // Agar cell aapne bhara hai (original blank tha aur user ne value di hai)
                if (original[i][j] == 0 && user[i][j] != 0) {
                    val = string(PURPLE) + to_string(user[i][j]) + RESET;
                } else {
                    val = to_string(user[i][j]);
                }
            } else if(user[i][j] == solution[i][j]) {
                val = string(GREEN) + to_string(user[i][j]) + RESET;
            } else {
                val = string(RED) + to_string(user[i][j]) + RESET;
            }

            if(i == curR && j == curC)
                cout << YELLOW << "[" << val << "]" << RESET;
            else
                cout << " " << val << " ";

            if((j + 1) % 3 == 0)
                cout << "|";
        }

        cout << "\n";
    }

    cout << "    +-------+-------+-------+\n";
}

// SAFE CHECK
bool isSafe(int grid[N][N], int row, int col, int num) {
    for(int x=0;x<9;x++)
        if(grid[row][x]==num || grid[x][col]==num)
            return false;

    int sr = row - row%3;
    int sc = col - col%3;

    for(int i=0;i<3;i++)
        for(int j=0;j<3;j++)
            if(grid[sr+i][sc+j]==num)
                return false;

    return true;
}

// SOLVER
bool solveSudoku(int grid[N][N]) {
    for(int i=0;i<9;i++) {
        for(int j=0;j<9;j++) {
            if(grid[i][j]==0) {

                vector<int> nums = {1,2,3,4,5,6,7,8,9};
                random_shuffle(nums.begin(), nums.end());

                for(int num : nums) {
                    if(isSafe(grid,i,j,num)) {
                        grid[i][j]=num;
                        if(solveSudoku(grid)) return true;
                        grid[i][j]=0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

// GENERATION
void fillBox(int grid[N][N], int row, int col) {
    vector<int> nums = {1,2,3,4,5,6,7,8,9};
    random_shuffle(nums.begin(), nums.end());

    int k=0;
    for(int i=0;i<3;i++)
        for(int j=0;j<3;j++)
            grid[row+i][col+j] = nums[k++];
}

void fillDiagonal(int grid[N][N]) {
    for(int i=0;i<9;i+=3)
        fillBox(grid, i, i);
}

void removeDigits(int grid[N][N], int count) {
    while(count > 0) {
        int i = rand()%9;
        int j = rand()%9;
        if(grid[i][j] != 0) {
            grid[i][j] = 0;
            count--;
        }
    }
}

// COUNT WRONG
int countIncorrect(int user[N][N], int solution[N][N]) {
    int wrong = 0;
    for(int i=0;i<9;i++)
        for(int j=0;j<9;j++)
            if(user[i][j] != solution[i][j])
                wrong++;
    return wrong;
}

bool sudokuGame() {
    // Console ki encoding UTF-8 karne ke liye
    SetConsoleOutputCP(CP_UTF8);
    SetConsoleCP(CP_UTF8);

    srand(time(0));

    int grid[N][N] = {0};

    fillDiagonal(grid);
    solveSudoku(grid);

    int solution[N][N];
    for(int i=0;i<9;i++)
        for(int j=0;j<9;j++)
            solution[i][j] = grid[i][j];

    removeDigits(grid, 30); // EASY

    int userGrid[N][N];
    for(int i=0;i<9;i++)
        for(int j=0;j<9;j++)
            userGrid[i][j] = grid[i][j];

    int curR = 0, curC = 0;

    // 🎮 GAME LOOP
    while(true) {

        system("cls");

        cout << "🟢 SUDOKU GAME - EASY LEVEL 🎮\n";
        cout << "🕹️ W/A/S/D = Move 🚀 | 1-9 = Fill ✍️ | 0 = Clear ❌ | Q = Submit 🏁\n";

        // Yahan original grid pass kiya taaki aapke bhare gaye cells track ho sakein
        printGrid(userGrid, grid, solution, curR, curC);

        char ch = getch();

        if(ch=='q' || ch=='Q') break; 

        if((ch=='w' || ch=='W') && curR>0) curR--;
        else if((ch=='s' || ch=='S') && curR<8) curR++;
        else if((ch=='a' || ch=='A') && curC>0) curC--;
        else if((ch=='d' || ch=='D') && curC<8) curC++;

        else if(ch>='0' && ch<='9') {
            int num = ch - '0';
            if(grid[curR][curC]==0)
                userGrid[curR][curC] = num;
        }
    }

    int attempts = 3;

    while(attempts--) {

        int wrong = countIncorrect(userGrid, solution);

        if(wrong == 0) {
            revealColors = true; // Colors reveal only when correct
            cout << "\n🎉 Perfect! You solved the Sudoku correctly! 🏆\n";
            printGrid(userGrid, grid, solution, curR, curC);
            return 0;
        } else {
            cout << "\n❌ " << wrong << " cells are incorrect! 📉\n";
        }

        if(attempts == 0) break;

        cout << "❤️ Attempts left: " << attempts << endl;
        cout << "⌨️ Press any key to edit...\n";
        getch();

        while(true) {

            system("cls");

            cout << "✏️ SUDOKU GAME (EDIT MODE) 🛠️\n";
            cout << "🕹️ W/A/S/D = Move 🚀 | 1-9 = Fill ✍️ | 0 = Clear ❌ | Q = Submit 🏁\n";

            // Yahan bhi original grid pass kiya hai
            printGrid(userGrid, grid, solution, curR, curC);

            char ch = getch();

            if(ch=='q' || ch=='Q') break;

            if((ch=='w' || ch=='W') && curR>0) curR--;
            else if((ch=='s' || ch=='S') && curR<8) curR++;
            else if((ch=='a' || ch=='A') && curC>0) curC--;
            else if((ch=='d' || ch=='D') && curC<8) curC++;

            else if(ch>='0' && ch<='9') {
                int num = ch - '0';
                if(grid[curR][curC]==0)
                    userGrid[curR][curC] = num;
            }
        }
    }

    // 💀 Game Over
    revealColors = true; 
    cout << "\n💀 Game Over! 📉\n";
    
    cout << "\n🔍 Your Final Submission:\n";
    printGrid(userGrid, grid, solution, -1, -1);
    
    cout << "\n🏆 Correct Solution:\n";
    printGrid(solution, grid, solution, -1, -1);

    return false;
}