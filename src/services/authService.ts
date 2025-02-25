// src/services/authService.ts
export const loginRequest = async (loginType: string, idToken: string) => {
  try {
    const res = await fetch(
      "http://dev.unretired.co.kr/api/auth/signin/open-id",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          loginType,
          idToken,
          device: { deviceId: "learner1", os: "ANDROID", type: "PC" },
        }),
      }
    );

    console.log("res :", res);

    if (!res.ok) throw new Error(`Login failed: ${res.statusText}`);

    const data = await res.json();
    return data; // accessToken, refreshToken 반환
  } catch (error) {
    console.error("Login API error:", error);
    return null;
  }
};
