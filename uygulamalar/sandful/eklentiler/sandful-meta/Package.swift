// swift-tools-version: 5.9
import PackageDescription

// Sandful'un Meta (Facebook) SDK köprüsü, iPhone tarafı. Yalnız ölçüm çekirdeği (FacebookCore); giriş ve paylaşım yok.
let package = Package(
    name: "SandfulMeta",
    platforms: [.iOS(.v15)],
    products: [
        .library(
            name: "SandfulMeta",
            targets: ["MetaPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor-swift-pm.git", from: "8.0.0"),
        .package(url: "https://github.com/facebook/facebook-ios-sdk.git", exact: "19.0.1")
    ],
    targets: [
        .target(
            name: "MetaPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-swift-pm"),
                .product(name: "Cordova", package: "capacitor-swift-pm"),
                .product(name: "FacebookCore", package: "facebook-ios-sdk")
            ],
            path: "ios/Plugin")
    ]
)
