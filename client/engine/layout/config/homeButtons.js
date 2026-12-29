import { UI } from "../../UI/UI.js";



export const HOME_LAYOUT = {
    screen: 'home',

    nodes:({ appState, weeklyLeaderboard, metrics }) => [
UI.card({
            id: "welcome",
            owner: "home",
            layout: { type: "vertical" },

            children: [
            UI.column({
            gap: 0,
            children: [
                UI.text({
                    id: "title",
                    typography: "title",
                    color: "heading",
                    value: "Welcome to the Educational Lessons App"
                }),
               UI.divider({
    color: "#ff0000",
    thickness: 2,
    margin: 12
}),
                UI.text({
                    id: "prompt",
                    typography: "body",
                    color: "text",
                    value: appState.user
                        ? `Welcome back, ${appState.user.displayName || appState.user.email || ""}!`
                        : "Create an account or log in to continue."
                }),
      

            ]


        }),
        
             UI.row({
            gap: 6,
            wrap: true,
            children: appState.user
                ? [
                    UI.button({
                        id: "profile-button",
                        action: "openPlayerProfile",
                        text: "My Profile"
                    }),
                   UI.divider({
    color: "#ff0000",
    thickness: 2,
    height: 20,
    margin: 12
}),
                    UI.button({
                        id: "continue-button",
                        action: "browseLessons",
                        text: "Continue Learning"
                    }),
                    UI.button({
                        id: "logout-button",
                        action: "logout",
                        text: "Log Out"
                    }),
                   
                ]
                : [
                    UI.button({
                        id: "register-button",
                        action: "showRegister",
                        text: "Create Account",
                        width: 200
                    }),
                    UI.button({
                        id: "login-button",
                        action: "showLogin",
                        text: "Log In",
                        width: 200
                    })
                ]
        })
    ]
    })
,

      UI.card({
    id: "weekly-leaderboard",
    owner: "home",
   layout: { type: "vertical" },
    children: [
        UI.column({
            gap: 8,
            children: [
                UI.text({
                    id: "weekly-title",
                    typography: "title",
                    color: "heading",
                    value: "🏆 Weekly Leaderboard"
                }),
                UI.text({
                    id: "weekly-week",
                    typography: "body",
                    color: "text",
                    value: `Week ${weeklyLeaderboard?.weekKey || ""}`
                }),
                ...(weeklyLeaderboard?.players?.length
                    ? weeklyLeaderboard.players.slice(0, 5).map((player, index) =>
                        UI.text({
                            id: `weekly-player-${player.userId}`,
                            typography: "body",
                            color: "text",
                            value: `${player.rank || index + 1}. ${player.displayName || "Learner"} — ${player.weeklyScore} points`
                        })
                    )
                    : [
                        UI.text({
                            id: "weekly-empty",
                            typography: "body",
                            color: "text",
                            value: "No weekly rankings yet. Complete a lesson to appear here!"
                        })
                    ])
            ]
        })
    ]
}),
    ]
};
    

