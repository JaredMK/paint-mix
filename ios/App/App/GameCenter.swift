import Capacitor
import GameKit
import UIKit

// The app's own web view controller: Capacitor's, plus the Game Center plugin below.
class PaletteViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(GameCenterPlugin())
    }
}

// Game Center for the game (src/gamecenter.js): sign in, achievements, the Endless streak leaderboard, Apple's screen.
//   signIn()               { signedIn, player }: silent. Apple's sign-in sheet, if it has one to show, is kept for open()
//   achieve({ ids, banner })   each achievement at 100%, with Apple's banner or without
//   score({ id, value })   a score for a leaderboard
//   open()                 { shown }: Apple's Game Center screen, or its sign-in sheet; shown false when it has neither
@objc(GameCenterPlugin)
public class GameCenterPlugin: CAPPlugin, CAPBridgedPlugin, GKGameCenterControllerDelegate {
    public let identifier = "GameCenterPlugin"
    public let jsName = "GameCenter"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "signIn", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "achieve", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "score", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "open", returnType: CAPPluginReturnPromise)
    ]

    // All of these are used on the main thread only.
    private var started = false
    private var answered = false
    private var signInSheet: UIViewController?
    private var waiting: [() -> Void] = []

    // Game Center calls the handler when it knows whether a player is signed in, and again whenever that changes.
    private func start(then done: @escaping () -> Void) {
        if answered { done(); return }
        waiting.append(done)
        if started { return }
        started = true
        GKLocalPlayer.local.authenticateHandler = { [weak self] sheet, _ in
            DispatchQueue.main.async {
                guard let self = self else { return }
                self.signInSheet = sheet
                self.answered = true
                let calls = self.waiting
                self.waiting = []
                calls.forEach { $0() }
            }
        }
    }

    @objc func signIn(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.start {
                let me = GKLocalPlayer.local
                call.resolve(["signedIn": me.isAuthenticated, "player": me.isAuthenticated ? me.teamPlayerID : ""])
            }
        }
    }

    @objc func achieve(_ call: CAPPluginCall) {
        let ids = call.getArray("ids", String.self) ?? []
        let banner = call.getBool("banner") ?? false
        DispatchQueue.main.async {
            guard GKLocalPlayer.local.isAuthenticated else { call.reject("Not signed in"); return }
            let list = ids.map { id -> GKAchievement in
                let one = GKAchievement(identifier: id)
                one.percentComplete = 100
                one.showsCompletionBanner = banner
                return one
            }
            GKAchievement.report(list) { error in
                if let error = error { call.reject(error.localizedDescription) } else { call.resolve() }
            }
        }
    }

    @objc func score(_ call: CAPPluginCall) {
        guard let id = call.getString("id"), let value = call.getInt("value") else { call.reject("No score"); return }
        DispatchQueue.main.async {
            guard GKLocalPlayer.local.isAuthenticated else { call.reject("Not signed in"); return }
            GKLeaderboard.submitScore(value, context: 0, player: GKLocalPlayer.local, leaderboardIDs: [id]) { error in
                if let error = error { call.reject(error.localizedDescription) } else { call.resolve() }
            }
        }
    }

    @objc func open(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.start {
                guard let page = self.bridge?.viewController, page.presentedViewController == nil else {
                    call.resolve(["shown": true])
                    return
                }
                if GKLocalPlayer.local.isAuthenticated {
                    let center = GKGameCenterViewController(state: .dashboard)
                    center.gameCenterDelegate = self
                    page.present(center, animated: true)
                    call.resolve(["shown": true])
                } else if let sheet = self.signInSheet {
                    self.signInSheet = nil
                    page.present(sheet, animated: true)
                    call.resolve(["shown": true])
                } else {
                    call.resolve(["shown": false])
                }
            }
        }
    }

    public func gameCenterViewControllerDidFinish(_ gameCenterViewController: GKGameCenterViewController) {
        gameCenterViewController.dismiss(animated: true)
    }
}
