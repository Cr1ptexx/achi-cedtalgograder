/*
 * Binomial Coefficient  (ex02e2_cnk, grader #1503)
 * Chapter    : dp
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;


int C(int n , int k , vector<vector<int>> &mem){
    
    if(n == k || k == 0){
        return 1;
    }
    if(mem[n][k] != -1){
        return mem[n][k];
    }
    return mem[n][k] = C(n-1 , k-1 , mem) + C(n-1 , k , mem);
}

int main() {
    int n , k; cin>>n>>k;
    vector<vector<int>> mem(n+1 , vector<int>(k+1 , -1));
    cout<<C(n,k , mem)<<endl;
}
