/*
 * Consecutive Ones  (ex00e5, grader #1491)
 * Chapter    : recursion
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;
vector<string> ans;

void recur(string result , int n , int k){
    if(result.size() == n){
        int count = 0;
        for(char x : result){
            if(count == k) break;
            if(x == '1'){
                count++;
            }else{
                count = 0;
            }
        }
        if(count == k){
            ans.push_back(result);
        }
        return;
    }
    result += '0';
    recur(result , n , k);
    result.pop_back();
    result += '1';
    recur(result , n , k);
}

int main() {
    int n , k; cin>>n>>k;
    recur("" , n , k);
    //sort(ans.begin() , ans.end());
    for(auto x: ans){
        cout<<x<<endl;
    }
}
