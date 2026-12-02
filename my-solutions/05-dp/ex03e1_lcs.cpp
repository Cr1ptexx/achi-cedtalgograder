/*
 * Longest Common Subsequence  (ex03e1_lcs, grader #1504)
 * Chapter    : dp
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    string a , b; cin>>a>>b;
    string l , h;
    if(a.length() > b.length()){
        h = a; l = b;
    }else{
        h = b; l = a;
    }
    vector<vector<int>> v(l.length()+1 , vector<int>(h.length()+1 , 0));
    for(int i = 1 ; i <= l.length() ; i++){
        for(int j = 1 ; j <= h.length() ; j++){
            if(l[i-1] == h[j-1]){
                v[i][j] = v[i-1][j-1]+1;
            }else{
                v[i][j] = max(v[i-1][j] , v[i][j-1]);
            }
        }
    }
    cout<<v[l.length()][h.length()];
}
