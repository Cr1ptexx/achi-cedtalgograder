/*
 * ตรวจจับไวรัส  (a62_q1b_virus, grader #1493)
 * Chapter    : divide-conquer
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */


#include <bits/stdc++.h>
using namespace std;

bool recur(vector<int> &v){
    int n = v.size();
    if(n == 2) return (v[0] == 0 && v[1] == 1);
    vector<int> L(v.begin() , v.begin()+n/2);
    vector<int> R(v.begin()+n/2 , v.end());
    if(!recur(R)){
        return false;
    }
    if(recur(L)) return true;
    reverse(L.begin(), L.end());
    return recur(L);
}


int main() {
    int n, k; cin >> n >> k;
    while (n--) {
        vector<int> v(1 << k);
        for (int &x : v) cin >> x;
        cout << (recur(v) ? "yes" : "no") << '\n';
    }
}