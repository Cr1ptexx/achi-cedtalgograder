/*
 * Columbia  (ex06e3_columbia, grader #1520)
 * Chapter    : shortest-path
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int r , c; cin>>r>>c;
    vector<vector<int>> grid(r , vector<int>(c));
    for(int i = 0 ; i < r ; i++){
        for(int j = 0 ; j < c ; j++){
            cin>>grid[i][j];
        }
    }
    long long INF = LLONG_MAX/4;
    vector<vector<long long>> dist(r , vector<long long >(c , INF));
    int dx[] = {1 , -1 , 0 , 0};
    int dy[] = {0 , 0 , 1 , -1};
    set<pair<long long, pair<int,int>>> s;
    dist[0][0] = 0;
    s.insert({0 , {0 , 0}});
    while(!s.empty()){
        auto [w , pv] = *s.begin();
        s.erase(s.begin());
        for(int d = 0 ; d < 4 ; d++){
            int nr = pv.first+dx[d] , nc = pv.second+dy[d];
            if(nr < 0 || nr >= r || nc < 0 || nc >= c) continue;
            if (dist[nr][nc] > w + grid[nr][nc]) {
                    s.erase({dist[nr][nc], {nr, nc}});
                    dist[nr][nc] = w + grid[nr][nc];
                    s.insert({dist[nr][nc], {nr, nc}});
            }
        }
    }
    for(int i = 0 ; i < r ; i++){
        for(int j = 0 ; j < c ;j++){
            cout<<dist[i][j]<<" ";
        }
        cout<<endl;
    }
}
