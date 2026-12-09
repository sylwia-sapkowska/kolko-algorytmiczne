// Sylwia Sapkowska
// Zadanie Palindrom
#include <bits/stdc++.h>
using namespace std;

int main() {
    string s; cin >> s;

    int n = (int)s.size();
    int l = 0, r = n-1;
    while (r >= l) {
        if (s[l] != s[r]) {
            cout << "NIE\n";
            return 0;
        }
        l++;
        r--;
    }
    cout << "TAK\n";

    return 0;
}