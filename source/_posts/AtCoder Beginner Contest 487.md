---
title: "AtCoder Beginner Contest 487"
date: 2026-12-05 21:59:00
categories:
  - 算法竞赛
tags:
  - 题解
  - Atcoder
mathjax: true
---
## 前言

我决定重新拾起来Competitive Programming，因为我觉得在Vibe Coding时代，我觉得代码的基础还是不能丢，我有打算在大学打XCPC，但是大学能不能考上并且和青海之前一样找不到比赛的教练和资格就是个问题了。

### A - Inch

这一题其实非常的简单，唯一注意的就是个小坑（后面会说）。

题目意思

美国人Takahashi君和巴西人Takahashi君比身高，如果美国Takahashi君高就输出他的身高A，反之就输出巴西Takahashi君身高B。

**注意美国Takahashi君的身高是英寸为单位，巴西Takahashi君身高是厘米为单位，需要化单位。**

**由于英尺给的数据是一个浮点数，因此要考虑精度的问题。**

代码如下：

```C++
void solve() {
  int a,b;
  cin >> a >> b;
  double inch = 2.54;
  if(a * inch > b) cout << "A" << endl;
  if(a * inch < b) cout << "B" << endl;
}
```

这样就不会有误差了，这次事件，圆满结束！

### B - D/vided by 2

Takahashi 君吃面包：吃第一块时满足感是 $A$，第二次是 $A+\dfrac{A}{2}$，第三次是 $A+\dfrac{A}{2}+\dfrac{A}{4}$，……直到满足感达到 $B$ 时停下，输出吃了面包的块数。

**数学核心思想：等比数列求和**

求和公式

$$S_n = \dfrac{a_1(1-q^n)}{1-q}$$

但是————还有一种特殊情况：
如果满意度最大满意度达不到Takahashi君的满意度就输出-1

最大满意度实际上就是数列的最大上界

推导过程如下：
$$S = \frac{a_1}{1-q}\quad\Rightarrow\quad S = \frac{a}{1-\frac{1}{2}} = \frac{a}{\frac{1}{2}} = 2a$$

具体代码：

```C++
void solve() {
  int a,b;
  cin >> a >> b;
  double sum = 0;
  double cur = a;
  int cnt = 0;
  //计算最大上界
  if(a * 2 <= b)
  {
    cout << -1 << endl;
    return ;
  }

  //等比数列求和
  for(int i = 1; ; i++)
  {
    sum += cur;
    cur /= 2;
    cnt = i;
    if(sum >= b)  break;
  }
  //输出第几次时达到满意程度
  cout << cnt << endl;  
    
}
```

### C - Melonpan

这是一个典型的BFS算法，其核心在于像水溅起涟漪一样一层接着一层，我们可以看官方Sample Input 1给出的解释：

![Sample Input 1](/images/weekly-19/ABC487.png)

我们可以实际上根据图上的箭头找出数学规律：

**大->小->大->小->大->小->大**

**奇数->偶数->奇数->偶数->奇数->偶数->奇数**

如果找不到规律就输出-1

听起来很简单，现在需要手撕代码：

```C++
int n;//棋盘边长
int a[505][505];// 棋盘数字，a[行][列
int dis[505][505]; // dis[x][y] = 吃到 (x,y) 时最少吃了几格

void solve() {
  cin >> n;
  for(int i = 0; i < n; i++)// 第 i 行X
  {
    for(int j = 0; j < n; j++)// 第 j 列
    {
      cin >> a[i][j];//把棋盘上的每个数字存进数列
    }
  }
  memset(dis, -1, sizeof dis);//初始化
  queue<pair<int,int>> q;//声明一个队列，每个元素是一对 (行, 列)
  dis[0][0] = 1;//起点标记“吃了 1 格”，然后放进队列，等着扩散。
  q.push({0,0});
  //四个方向的行列偏移：下、上、右、左。
  //k=0：(x+1, y) 下
  //k=1：(x-1, y) 上
  //k=2：(x, y+1) 右
  //k=3：(x, y-1) 左
  //这样后面循环 4 次就能把四个邻居都试一遍，不用写四段重复代码。
  int dx[4] = {1,-1,0,0},dy[4] = {0,0,1,-1};
  //开始找
  while(!q.empty())
  {
    auto [x,y] = q.front(); q.pop(); //取出待处理的格子

    if (x == n-1 && y == n-1)//找到最后一步
    {
      cout << dis[x][y] << endl;
      return ;
    }
    bool needSmaller = ((x + y) % 2 == 0);//判断下一步该大还是该小
    //试四个方向
    for (int k = 0; k < 4; k++) {
      int nx = x + dx[k], ny = y + dy[k];
      if (nx < 0 || nx >= n || ny < 0 || ny >= n) continue;

      if (needSmaller && a[nx][ny] >= a[x][y]) continue;
      if (!needSmaller && a[nx][ny] <= a[x][y]) continue;
      if (dis[nx][ny] != -1) continue;
      //记账并入队
      dis[nx][ny] = dis[x][y] + 1;
      q.push({nx, ny});
    }
  }
  cout << -1 << endl;//找不到输出-1

}

```

## 总结

写完了，我打算睡了凌晨了，明天还得上学，以后多写题解，智商也会高一些吧。
