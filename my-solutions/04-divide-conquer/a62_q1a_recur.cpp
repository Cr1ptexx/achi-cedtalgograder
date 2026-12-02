/*
 * Recursive Matrix  (a62_q1a_recur, grader #1495)
 * Chapter    : divide-conquer
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;


void recur(vector<vector<int>> &v , int a , int b , int x , int y){
    if(a == 0){
        v[x][y] = b;
        return;
    }
    int count = 1;
    for(int i = 0 ; i < pow(2,a) ; i += pow(2,a)/2){
        for(int j = 0 ; j < pow(2,a) ; j+= pow(2,a)/2){
            if(count == 2){
                recur(v , a-1 , b-1 , x+i , y+j);
            }
            else if(count == 3){
                recur(v , a-1 , b+1 , x+i , y+j);
            }
            else{
                recur(v , a-1 , b , x+i , y+j);
            }
            count++;
        }
    }
}

int main() {
    int a , b; cin>>a>>b;
    vector<vector<int>> v(pow(2,a) , vector<int>(pow(2,a)));
    recur(v , a , b , 0 , 0);
    for(auto row : v){
        for(auto col : row){
            cout<<col<<" ";
        }
        cout<<endl;
    }
}
