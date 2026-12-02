/*
 * Welcome to the dungeon  (da67_m2_dungeon, grader #1628)
 * Chapter    : greedy
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int N , D , T , Z;
    cin>>N>>D>>T>>Z;
    vector<vector<int>> v(Z+1);
    for(int i = 0 ; i < D ; i++){
        int t , z; cin>>t>>z;
        v[z].push_back(t);
    }
    for(auto &x : v){
        sort(x.begin() , x.end() , [](const auto &a , const auto &b){
            return a > b;
        });
    }
    int count = 0; bool stop = false;
    for(int i = 0 ; i < N ; i++){
        int n; cin>>n;
        for(int i = 0 ; i < n ; i++){
            int q; cin>>q;
            if(v[q].size() == 0 || T < v[q][v[q].size()-1]){
                stop = true; break;
            }
            T -= v[q][v[q].size()-1];
            v[q].pop_back();
        }
        if(!stop) count++;
        else break;
    }
    cout<<count<<endl;
}
