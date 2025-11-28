var app = angular.module("postApp", []);

app.controller("postCtrl", function ($scope, $http) {

    $http.get("data.json").then(function (response) {
        $scope.posts = response.data;

        let totalLikes = 0, totalReplies = 0, totalReposts = 0;

        $scope.posts.forEach(p => {
            totalLikes += p.likes || 0;
            totalReplies += p.replies || 0;
            totalReposts += p.reposts || 0;
        });

        let ctx = document.getElementById("pieChart").getContext("2d");

        new Chart(ctx, {
            type: "pie",
            data: {
                labels: ["Likes ❤️", "Replies 💬", "Reposts 🔁"],
                datasets: [{
                    data: [totalLikes, totalReplies, totalReposts],
                    backgroundColor: ["#ff4d6d", "#4dabff", "#ffe066"],
                }]
            }
        });
    });
});
