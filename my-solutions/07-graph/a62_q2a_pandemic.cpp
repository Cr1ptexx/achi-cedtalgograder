/*
 * Pandemic  (a62_q2a_pandemic, grader #1512)
 * Chapter    : graph
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int r , c , T; cin>>r>>c>>T;
    vector<pair<int , int>> pos;
    vector<vector<int>> v(r , vector<int>(c));
    vector<vector<int>> vis(r , vector<int>(c , false));
    for(int i = 0 ; i < r ; i++){
        for(int j = 0 ; j < c ; j++){
            int val; cin>>val;
            if(val == 1) pos.push_back({i,j});
            v[i][j] = val;
        }
    }
    int dr[] = {-1 , 1 , 0 , 0};
    int dc[] = {0 , 0 , -1 , 1};
    queue<pair<int , int>> q;
    for(auto x : pos){
        q.push(x);
        vis[x.first][x.second] = true;
    }
    int count = q.size();
    for(int d = 1 ; d <= T && !q.empty() ; d++){
        int sz = q.size();
        while(sz--){
            auto [i , j] = q.front(); q.pop();
            for(int w = 0 ; w < 4 ; w++){
                int ni = i + dr[w]; int nj = j + dc[w];
                if(ni < 0 || ni >= r || nj < 0 || nj>=c) continue;
                if(vis[ni][nj] || v[ni][nj] == 2) continue;
                vis[ni][nj] = true;
                q.push({ni , nj});
                count++;
            }
        }
    }
    cout<<count;
}
