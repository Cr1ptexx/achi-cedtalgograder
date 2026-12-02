/*
 * Day Cover  (a66_q1a_day_cover, grader #1653)
 * Chapter    : brute-force
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

void recur(vector<int> &result , int n , int count , int &ans , vector<vector<int>> &v , int m , int start){
    if(count >= ans) return;
    bool all = true;
    for (int d = 1; d <= n; d++) {
    if (result[d] == 0) { all = false; break; }
    }
    if (all) {
        ans = min(ans, count);
        return;
    }
    for(int i = start ; i < v.size() ; i++){
        for(auto n : v[i]){
            result[n]++;
        }
        recur(result , n , count+1 , ans , v , m , i+1);
        for(auto n : v[i]){
            result[n]--;
        }
    }
}

int main() {
    int n , m; cin>>n>>m;
    int ans = 25;
    vector<vector<int>> v;
    for(int i = 0 ; i < m ; i++){
        int val; cin>>val;
        vector<int> sub;
        for(int j = 0 ; j < val ; j++){
            int num; cin>>num;
            sub.push_back(num);
        }
        v.push_back(sub);
    }
    vector<int> result(n+1 , 0);
    recur(result , n , 0 , ans , v , m , 0);
    cout<<ans;
}
