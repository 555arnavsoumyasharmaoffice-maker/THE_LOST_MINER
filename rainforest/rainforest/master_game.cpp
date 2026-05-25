#include <iostream>
#include <vector>
#include <cstdlib>
#include <ctime>
#include <string>

using namespace std;

struct Riddle {
    string question;
    string answer;
    string hint;
};

int main() {
    // Browser ko batane ke liye ki hum JSON data bhej rahe hain
    cout << "Content-Type: application/json\n";
    cout << "Access-Control-Allow-Origin: *\n\n";

    // Aapki escaperoom_riddle.cpp ki original riddles database
    vector<Riddle> riddles = {
        {"I have branches, but no fruit, trunk, or leaves. What am I?", "bank", "Money place"},
        {"What can run but never walks, has a mouth but never talks?", "river", "Found in nature"},
        {"The more you use me, the sharper I get. What am I?", "brain", "Think intelligence"},
        {"I go up but never come down. What am I?", "age", "Related to time"},
        {"I have a neck but no head, and two arms but no hands. What am I?", "shirt", "You wear it"},
        {"What gets wetter the more it dries?", "towel", "Used after bathing"},
        {"I'm full of holes but still hold water. What am I?", "sponge", "Used for cleaning"}
    };

    // Random riddle select karne ke liye logic
    srand(time(0));
    int index = rand() % riddles.size();
    Riddle r = riddles[index];

    // Browser (JavaScript) ke liye JSON Output
    cout << "{\n";
    cout << "  \"question\": \"" << r.question << "\",\n";
    cout << "  \"answer\": \"" << r.answer << "\"\n";
    cout << "}\n";

    return 0;
}