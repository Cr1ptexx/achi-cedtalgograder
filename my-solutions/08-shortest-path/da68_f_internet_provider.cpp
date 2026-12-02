/*
 * Internet Provider (MST)  (da68_f_internet_provider, grader #1664)
 * Chapter    : shortest-path
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int n , m , rate , k; cin>>n>>m>>rate>>k;
    vector<vector<pair<int , int>>> adj(n+1);
    for(int i = 0 ; i < m ; i++){
        int a , b , c; cin>>a>>b>>c;
        adj[a].push_back({b , c});
        adj[b].push_back({a , c});
    }
    long long INF = LLONG_MAX/4;
    vector<bool> inTree(n+1 , false);
    vector<long long> key(n+1 , INF);
    set<pair<int , int>> s;
    vector<int> memo;
    key[1] = 0;
    s.insert({0 , 1});
    int total = 0;
    int mark = 0;
    while(!s.empty()){
        auto [k , u] = *s.begin();
        s.erase(s.begin());
        inTree[u] = true;
        memo.push_back(k);
        total += (k*rate);
        for(auto [v , w] : adj[u]){
            if(!inTree[v] && key[v] > w){
                s.erase({key[v] , v});
                key[v] = w;
                s.insert({key[v] , v});
            }
        }
    }
    sort(memo.begin() , memo.end());
    if(k >= 2){
        for(int i = 0 ; i < k-1 ; i++){
            total -= (rate*memo[memo.size()-1]);
            memo.pop_back();
        }
    }
    cout<<total;
}
