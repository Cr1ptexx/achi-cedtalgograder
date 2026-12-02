/*
 * Detecting Cycle  (ex05m1_cycle, grader #1513)
 * Chapter    : graph
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int T; cin>>T;
    for(int i = 0 ; i < T ; i++){
        bool check = false;
        int v , e; cin>>v>>e;
        vector<vector<int>> adj(v);
        int parent;
        for(int i = 0 ; i < e ; i++){
            int a , b; cin>>a>>b;
            parent = a;
            adj[a].push_back(b);
            adj[b].push_back(a);
        }
        vector<bool> vis(v , false);
        vector<int> par(v, -1);
        queue<int> q;
        for(int i = 0 ; i < v ; i++){
            if(vis[i]) continue;
            q.push(i);
            vis[i] = true;
            while(!q.empty()){
                int u = q.front(); q.pop();
                for(auto x : adj[u]){
                    if(!vis[x]){
                        vis[x] = true;
                        par[x] = u;
                        q.push(x);
                    }
                    else if(x != par[u]){
                        check = true;
                    }
                }
            }
        }
        if(check) cout<<"YES"<<endl;
        else cout<<"NO"<<endl;
    }
}
