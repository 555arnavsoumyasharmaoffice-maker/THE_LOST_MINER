#include <iostream>
using namespace std;

char board[3][3] = {
    {' ',' ',' '},
    {' ',' ',' '},
    {' ',' ',' '}
};

void printBoard(){

    cout << endl;

    for(int i=0;i<3;i++){

        for(int j=0;j<3;j++){

            cout << board[i][j];

            if(j<2) cout << " | ";
        }

        cout << endl;

        if(i<2)
            cout << "--|---|--" << endl;
    }

    cout << endl;
}

bool checkWin(char p){

    for(int i=0;i<3;i++){

        if(board[i][0]==p &&
           board[i][1]==p &&
           board[i][2]==p)
            return true;
    }

    for(int i=0;i<3;i++){

        if(board[0][i]==p &&
           board[1][i]==p &&
           board[2][i]==p)
            return true;
    }

    if(board[0][0]==p &&
       board[1][1]==p &&
       board[2][2]==p)
        return true;

    if(board[0][2]==p &&
       board[1][1]==p &&
       board[2][0]==p)
        return true;

    return false;
}

int main(){

    int row,col;

    while(true){

        printBoard();

        cout<<"Enter row and column: ";
        cin>>row>>col;

        if(board[row][col]==' ')
            board[row][col]='X';

        if(checkWin('X')){

            cout<<"Player Wins!";
            break;
        }
    }

    return 0;
}