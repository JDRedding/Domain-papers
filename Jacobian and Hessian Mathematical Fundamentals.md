# Jacobian and Hessian Mathematical Fundamentals

The Jacobian describes how a mapping changes to first order; the Hessian describes how the gradient of a scalar function changes to first order, producing the scalar function's second-order correction. Both are local differential constructions whose validity depends on the stated differentiability assumptions.

- Jacobian: Local transformation, stretching, orientation, and first-order sensitivity.
- Hessian: Gradient variation, quadratic behavior, and second-order sensitivity.
- Eigenstructure: Principal directions and second directional derivatives.
- Determinant: Local volume scaling for square Jacobians.
- Rank: Independent directions retained by linearization.
- Taylor expansion: Reconstruction of local behavior from derivatives.

## Types and Variables
- $n,m,p\in\mathbb{N}_{>0}$: Dimensions.
- $F:\mathbb{R}^n\to\mathbb{R}^m$: Vector-valued differentiable map.
- $G:\mathbb{R}^m\to\mathbb{R}^p$: Vector-valued differentiable map.
- $f:\mathbb{R}^n\to\mathbb{R}$: Scalar-valued function.
- $g:\mathbb{R}^m\to\mathbb{R}$: Scalar-valued function.
- $F_i:\mathbb{R}^n\to\mathbb{R}$: Component of $F$.
- $x,h,u,v\in\mathbb{R}^n$: Position, displacement, and directions.
- $e_j$: Standard basis vector.
- $J_F(x)\in\mathbb{R}^{m\times n}$: Jacobian matrix.
- $\nabla f(x)\in\mathbb{R}^n$: Gradient vector.
- $H_f(x)\in\mathbb{R}^{n\times n}$: Hessian matrix.
- $DF,D^2F$: First and second derivatives.
- $I_n$: Identity matrix.
- $\lambda_i,v_i$: Eigenvalue and eigenvector.
- $\sigma_i$: Singular value.
- $A^T,A^{-1}$: Transpose and inverse.
- $\det(A),{rank}(A),{tr}(A)$: Determinant, rank, and trace.
- $\|x\|$: Euclidean norm.
- $o(\|h\|^k)$: Remainder negligible relative to $\|h\|^k$ as $h\to0$.

## 1. Jacobian: First-Order Transformation
For $F(x)=(F_1(x),\ldots,F_m(x))^T$:

$$
J_F(x)=DF(x)=\left[\frac{\partial F_i}{\partial x_j}(x)\right]_{i=1,\ldots,m;\,j=1,\ldots,n}
$$

$$
\frac{\partial F_i}{\partial x_j}(x)=\lim_{t\to0}\frac{F_i(x+te_j)-F_i(x)}{t}
$$

Directional derivative:

$$
D_vF(x)=J_F(x)v
$$

For scalar $f$:

$$
J_f(x)=\nabla f(x)^T,\qquad D_vf(x)=\nabla f(x)^Tv
$$

First-order Taylor expansion:

$$
F(x+h)=F(x)+J_F(x)h+o(\|h\|)
$$

Differentiability condition:

$$
\lim_{h\to0}\frac{\|F(x+h)-F(x)-J_F(x)h\|}{\|h\|}=0
$$

## 2. Jacobian Chain Rule
For $G:\mathbb{R}^m\to\mathbb{R}^p$:

$$
J_{G\circ F}(x)=J_G(F(x))J_F(x)
$$

Component form:

$$
\frac{\partial(G\circ F)_i}{\partial x_j}=\sum_{k=1}^m\frac{\partial G_i}{\partial y_k}(F(x))\frac{\partial F_k}{\partial x_j}(x)
$$

## 3. Local Volume and Orientation
For $m=n$:

$$
s_F(x)=|\det J_F(x)|
$$

$$
dV_y=|\det J_F(x)|\,dV_x
$$

- $\det J_F>0$: Orientation preserved.
- $\det J_F<0$: Orientation reversed.
- $\det J_F=0$: Singular linearization.

For $m\ge n$, the $n$-dimensional volume scaling is:

$$
s_F(x)=\sqrt{\det(J_F(x)^TJ_F(x))}
$$

For a $2\times2$ matrix:

$$
J=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad \det J=ad-bc
$$

## 4. Rank and Singular Values
Singular value decomposition:

$$
J_F=U\Sigma V^T
$$

$$
\sigma_i^2=\lambda_i(J_F^TJ_F)
$$

$$
{rank}(J_F)={N_n}\{i:\sigma_i>0\}
$$

${N_n}$ = #

For square $J_F$:

$$
|\det J_F|=\prod_{i=1}^n\sigma_i
$$

Singular values measure principal local stretching; rank measures independent first-order output directions.

## 5. Hessian: Second-Order Variation
For twice differentiable $f:\mathbb{R}^n\to\mathbb{R}$:

$$
H_f(x)=\left[\frac{\partial^2f}{\partial x_i\partial x_j}(x)\right]_{i,j=1}^n
$$

Relationship to the gradient:

$$
H_f(x)=J_{\nabla f}(x)=D(\nabla f)(x)
$$

For $f\in C^2$:

$$
H_f(x)=H_f(x)^T
$$

Second derivative as a bilinear form:

$$
D^2f(x)[u,v]=u^TH_f(x)v
$$

Directional second derivative:

$$
D_v^2f(x)=v^TH_f(x)v
$$

## 6. Second-Order Taylor Expansion
For $f\in C^2$ near $x$:

$$
f(x+h)=f(x)+\nabla f(x)^Th+\frac12h^TH_f(x)h+o(\|h\|^2)
$$

Quadratic form:

$$
Q_x(h)=h^TH_f(x)h=\sum_{i,j=1}^nH_{ij}(x)h_ih_j
$$

For $n=2$, with $h=(h_1,h_2)^T$:

$$
Q_x(h)=f_{xx}h_1^2+2f_{xy}h_1h_2+f_{yy}h_2^2
$$

## 7. Hessian Eigenstructure
For symmetric $H_f$:

$$
H_fv_i=\lambda_iv_i
$$

$$
\det(H_f-\lambda I_n)=0
$$

Spectral decomposition:

$$
H_f=Q\Lambda Q^T,\qquad Q^TQ=I_n
$$

$$
\Lambda={diag}(\lambda_1,\ldots,\lambda_n)
$$

Quadratic decomposition:

$$
h^TH_fh=\sum_{i=1}^n\lambda_i(q_i^Th)^2
$$

Rayleigh quotient extrema:

$$
\lambda_{\min}=\min_{\|v\|=1}v^TH_fv
$$

$$
\lambda_{\max}=\max_{\|v\|=1}v^TH_fv
$$

Trace and determinant:

$$
{tr}(H_f)=\sum_i\lambda_i,\qquad \det(H_f)=\prod_i\lambda_i
$$

## 8. Critical-Point Classification
Critical point:

$$
\nabla f(x_0)=0
$$

Local expansion:

$$
f(x_0+h)-f(x_0)=\frac12h^TH_f(x_0)h+o(\|h\|^2)
$$

- All $\lambda_i>0$: Strict local minimum.
- All $\lambda_i<0$: Strict local maximum.
- Mixed positive and negative eigenvalues: Saddle point.
- Zero eigenvalues without mixed signs: Second-order test inconclusive.

For $n=2$:

$$
H_f=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}
$$

$$
\Delta=\det H_f=f_{xx}f_{yy}-f_{xy}^2
$$

- $\Delta>0,\ f_{xx}>0$: Strict local minimum.
- $\Delta>0,\ f_{xx}<0$: Strict local maximum.
- $\Delta<0$: Saddle point.
- $\Delta=0$: Inconclusive.

Eigenvalues of a symmetric $2\times2$ matrix:

$$
H=\begin{pmatrix}a&b\\b&c\end{pmatrix}
$$

$$
\lambda_{\pm}=\frac{a+c\pm\sqrt{(a-c)^2+4b^2}}{2}
$$

## 9. Second-Order Chain Rule
For $f=g\circ F$:

$$
\nabla f(x)=J_F(x)^T\nabla g(F(x))
$$

$$
H_f(x)=J_F(x)^TH_g(F(x))J_F(x)+\sum_{k=1}^m\frac{\partial g}{\partial y_k}(F(x))H_{F_k}(x)
$$

For affine $F(x)=Ax+b$:

$$
H_{g\circ F}(x)=A^TH_g(Ax+b)A
$$

## 10. Newton's Method
Second-order optimization:

$$
H_f(x_k)h_k=-\nabla f(x_k)
$$

$$
x_{k+1}=x_k+h_k
$$

If $H_f(x_k)$ is invertible:

$$
x_{k+1}=x_k-H_f(x_k)^{-1}\nabla f(x_k)
$$

Root finding for $F:\mathbb{R}^n\to\mathbb{R}^n$:

$$
J_F(x_k)h_k=-F(x_k)
$$

$$
x_{k+1}=x_k+h_k
$$

If $J_F(x_k)$ is invertible:

$$
x_{k+1}=x_k-J_F(x_k)^{-1}F(x_k)
$$

## 11. Vector-Valued Second Derivatives
For $F:\mathbb{R}^n\to\mathbb{R}^m$:

$$
\mathcal H_{ijk}(x)=\frac{\partial^2F_i}{\partial x_j\partial x_k}(x)
$$

$$
\mathcal H\in\mathbb{R}^{m\times n\times n}
$$

$$
D^2F(x)[u,v]_i=u^TH_{F_i}(x)v
$$

Second-order vector Taylor expansion, assuming $F\in C^2$:

$$
F(x+h)=F(x)+J_F(x)h+\frac12D^2F(x)[h,h]+o(\|h\|^2)
$$

## 12. Worked Example
Let:

$$
F(x,y)=\begin{pmatrix}x^2y\\x+y^2\end{pmatrix}
$$

Jacobian:

$$
J_F(x,y)=\begin{pmatrix}2xy&x^2\\1&2y\end{pmatrix}
$$

Determinant:

$$
\det J_F(x,y)=4xy^2-x^2
$$

Component Hessians:

$$
H_{F_1}(x,y)=\begin{pmatrix}2y&2x\\2x&0\end{pmatrix}
$$

$$
H_{F_2}(x,y)=\begin{pmatrix}0&0\\0&2\end{pmatrix}
$$

At $(x,y)=(1,1)$:

$$
J_F(1,1)=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad \det J_F(1,1)=3
$$

For $h=(a,b)^T$:

$$
J_F(1,1)h=\begin{pmatrix}2a+b\\a+2b\end{pmatrix}
$$

$$
\frac12D^2F(1,1)[h,h]=\begin{pmatrix}a^2+2ab\\b^2\end{pmatrix}
$$

Exact expansion:

$$
F((1,1)+h)=\begin{pmatrix}1\\2\end{pmatrix}+\begin{pmatrix}2a+b\\a+2b\end{pmatrix}+\begin{pmatrix}a^2+2ab\\b^2\end{pmatrix}+\begin{pmatrix}a^2b\\0\end{pmatrix}
$$

## 13. Fundamental Relationships
**Jacobian:** First-order local transformation.

$$
DF(x)=J_F(x)
$$

**Hessian:** Second-order local variation of a scalar function.

$$
D^2f(x)[u,v]=u^TH_f(x)v
$$

**Gradient-Hessian relationship:**

$$
H_f(x)=J_{\nabla f}(x)
$$

**Combined local approximation:**

$$
F(x+h)=F(x)+J_F(x)h+\frac12D^2F(x)[h,h]+o(\|h\|^2)
$$

