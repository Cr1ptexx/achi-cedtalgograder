/*
 * Cable Company (MST)  (ex06e1_cable, grader #1514)
 * Chapter    : shortest-path
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin>>n;
    vector<vector<pair<int , int>>> adj(n);
    for(int i = 0 ; i < n ; i++){
        for(int j = i+1 ; j < n ; j++){
            int c; cin>>c;
            adj[i].push_back({j , c});
            adj[j].push_back({i , c});
        }
    }
    long long INF = LLONG_MAX/4;
    vector<long long> key(n , INF);
    vector<bool> inTree(n+1 , false);
    set<pair<int , int>> s;
    key[1] = 0;
    
    s.insert({0, 1});
    long long total = 0;

    while(!s.empty()){
        auto [k , u] = *s.begin();
        s.erase(s.begin());
        inTree[u] = true;
        total += k;
        for(auto [v , w] : adj[u]){
            if(!inTree[v] && w < key[v]){
               s.erase({key[v] , v});
               key[v] = w;
               s.insert({key[v] , v});
            }
        }
    }
    cout<<total;
}
