#include <bits/stdc++.h>
using namespace std;

/*
4
1 1 2 2
!   !

4 przedziały jednoelementowe: 1 + 1 + 2 + 2 = 6
3 przedziały dwuelementowe: 2 + 3 + 4 = 9
2 przedziały trzyelementowe: 4 + 5 = 9
1 przedział czteroelementowy: 6

6 + 9 + 9 + 6 = 30
*/

/*
n
1e9 1e9 1e9 ... 1e9 1e9

n + (n - 1) + (n - 2) + ... + 2 + 1 = n * (n + 1) / 2
4 * 5 / 2 = 10 przedzialow

Jesli n = 1e5, to przedzialow jest około 5e9.

int = 32

[-2^31, 2^31]

2^31 ~ 2e9

wynik >= liczba przedzialow * suma liczb w przedziale
wynik >= 5e9 * 1e9 = 5e18

long long = 64
[-2^63, 2^63] 

2^63 ~ 9e18

__int128 = 128 bitów
[-2^127, 2^127]
*/


int main() {
    ios_base::sync_with_stdio(0);
    cin.tie(0);

    int n;
    cin >> n;
    vector<int>a(n);
    // a[0], a[1], ..., a[lewy], ..., a[prawy], ..., a[n - 1]
    //   

    // 4 elementy: a[0], a[1], a[2], a[3]
    //                    ^

    // 2 opcje na lewy, 3 opcje na prawy
    // 2 * 3 = 6

    // Pytanie: mam `i`, do ilu przedziałów należy indeks `i`?
    // stąd wiem ile razy do wyniku dodać a[i].

    // a[0], a[1], ... a[i], ... a[n-1]
    // (i + 1) * (n - i) 


    //                   lewy 
    //                               prawy    
    for (int i = 0; i <= n - 1; i++) {
        cin >> a[i];
    }

    // for (int i = 0; i < n; i++) cout << a[i] << " ";
    // cout << "\n";

    long long wynik = 0;
    for (int i = 0; i < n; i++) {
        wynik += a[i] * (i + 1) * (n - i);
    }

    // wszystkich przedziałow jest n*(n+1)/2 ~ n^2
    // Złożoność naszego programu: O(n^3)

    // for (int lewy = 0; lewy < n; lewy++) {
    //     for (int prawy = lewy; prawy < n; prawy++) {
    //         // [lewy koniec, prawy koniec]
    //         for (int indeks = lewy; indeks <= prawy; indeks++) {
    //             wynik += a[indeks];
    //         }
    //     }
    // }

    cout << wynik << "\n";

    return 0;
}