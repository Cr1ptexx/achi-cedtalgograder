/*
 * Buffet  (a60b_mid_p1_buffet, grader #1515)
 * Chapter    : greedy
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int f , w , n; cin>>f>>w>>n;
    vector<int> v(n+1 , 0);
    for(int i = 0 ; i < f ; i++){
        int val; cin>>val;
        v[val] = 1;
    }
    int j = 1; int count = 0;
    while(j <= n){
        if(v[j] == 1){
            count++;
            for(int i = 0 ; i < 2*w ; i++){
                j++;
            }
        }
        j++;
    }
    cout<<count;
}
