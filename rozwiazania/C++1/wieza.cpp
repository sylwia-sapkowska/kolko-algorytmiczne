// Sylwia Sapkowska
// Zadanie Wieza
#include <bits/stdc++.h>
using namespace std;

int main() {
    int x1, y1; cin >> x1 >> y1;
    int x2, y2; cin >> x2 >> y2;

    if (x1 == x2 && y1 == y2) {
        cout << "NIE\n";
    } else if (x1 == x2 || y1 == y2) {
        cout << "TAK\n";
    } else {
        cout << "NIE\n";
    }

    return 0;
}