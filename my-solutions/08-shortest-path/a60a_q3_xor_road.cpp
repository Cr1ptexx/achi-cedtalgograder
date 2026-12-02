/*
 * XOR Road (MST)  (a60a_q3_xor_road, grader #1517)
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
    vector<vector<pair<int , int>>> adj(n+1);
    vector<int> v(n+1);
    for(int i = 1 ; i<= n ; i++){
        cin>>v[i];
    }
    for(int i = 1 ; i <= n ; i++){
        for(int j = 1 ; j <= n ; j++){
            if(j == i) continue;
            adj[i].push_back({j , -(v[i]^v[j])});
        }
    }
    long long INF = LLONG_MAX;
    vector<long long> key(n+1 , INF);
    vector<bool> inTree(n+1 , false);
    long long total = 0;
    set<pair<int , int>> s;
    key[1] = 0;
    s.insert({0 , 1});
    while(!s.empty()){
        auto [k , u] = *s.begin();
        s.erase(s.begin());
        total += k;
        inTree[u] = true;
        for(auto [v , w] : adj[u]){
            if(!inTree[v] && key[v] > w){
                s.erase({key[v] , v});
                key[v] = w;
                s.insert({key[v] , v});
            }
        }
    }
    cout<<-total;
}
