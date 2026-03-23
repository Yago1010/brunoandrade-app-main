//
//  AppManager.swift
//  GetOut
//
//  Módulo nativo para buscar apps instalados no iOS
//

import Foundation
import UIKit

@objc(AppManager)
class AppManager: NSObject {
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
  
  @objc
  func getInstalledApps(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    
    print("🔍 [AppManager] Starting app detection...")
    
    // Lista de apps comuns com seus URL schemes
    let commonApps = [
      ["name": "Instagram", "scheme": "instagram://", "bundleId": "com.burbn.instagram"],
      ["name": "TikTok", "scheme": "tiktok://", "bundleId": "com.zhiliaoapp.musically"],
      ["name": "YouTube", "scheme": "youtube://", "bundleId": "com.google.ios.youtube"],
      ["name": "Facebook", "scheme": "fb://", "bundleId": "com.facebook.Facebook"],
      ["name": "Twitter", "scheme": "twitter://", "bundleId": "com.atebits.Tweetie2"],
      ["name": "WhatsApp", "scheme": "whatsapp://", "bundleId": "net.whatsapp.WhatsApp"],
      ["name": "Spotify", "scheme": "spotify://", "bundleId": "com.spotify.client"],
      ["name": "Netflix", "scheme": "nflx://", "bundleId": "com.netflix.Netflix"],
      ["name": "Snapchat", "scheme": "snapchat://", "bundleId": "com.toyopagroup.picaboo"],
      ["name": "Reddit", "scheme": "reddit://", "bundleId": "com.reddit.Reddit"],
      ["name": "Telegram", "scheme": "tg://", "bundleId": "ph.telegra.Telegraph"],
      ["name": "Discord", "scheme": "discord://", "bundleId": "com.hammerandchisel.discord"],
      ["name": "Pinterest", "scheme": "pinterest://", "bundleId": "pinterest"],
      ["name": "LinkedIn", "scheme": "linkedin://", "bundleId": "com.linkedin.LinkedIn"],
      ["name": "Twitch", "scheme": "twitch://", "bundleId": "tv.twitch"],
      ["name": "Amazon", "scheme": "amazon://", "bundleId": "com.amazon.Amazon"],
      ["name": "Gmail", "scheme": "googlegmail://", "bundleId": "com.google.Gmail"],
      ["name": "Chrome", "scheme": "googlechrome://", "bundleId": "com.google.chrome.ios"],
      ["name": "Safari", "scheme": "x-safari-https://apple.com", "bundleId": "com.apple.mobilesafari"],
      ["name": "Messages", "scheme": "sms://", "bundleId": "com.apple.MobileSMS"],
    ]
    
    var installedApps: [[String: Any]] = []
    var testedCount = 0
    var foundCount = 0
    
    for app in commonApps {
      testedCount += 1
      
      if let scheme = app["scheme"] as? String,
         let appName = app["name"] as? String,
         let url = URL(string: scheme) {
        
        let canOpen = UIApplication.shared.canOpenURL(url)
        print("🔍 [AppManager] Testing \(appName): scheme=\(scheme) canOpen=\(canOpen)")
        
        if canOpen {
          foundCount += 1
          
          var appInfo: [String: Any] = [
            "id": app["bundleId"] ?? UUID().uuidString,
            "name": appName,
            "packageName": app["bundleId"] ?? "",
          ]
          
          // Tenta obter o ícone do app
          if let bundleId = app["bundleId"] as? String {
            if let iconData = getAppIcon(bundleId: bundleId) {
              appInfo["icon"] = iconData
            }
          }
          
          installedApps.append(appInfo)
          print("✅ [AppManager] Found: \(appName)")
        }
      }
    }
    
    print("📊 [AppManager] Tested \(testedCount) apps, found \(foundCount)")
    
    // Ordena alfabeticamente
    installedApps.sort { (app1, app2) -> Bool in
      let name1 = app1["name"] as? String ?? ""
      let name2 = app2["name"] as? String ?? ""
      return name1 < name2
    }
    
    // Se não encontrou nenhum app real, retorna apps de teste/simulador
    if installedApps.isEmpty {
      print("⚠️ [AppManager] No apps detected, returning test apps for simulator/development")
      installedApps = [
        ["id": "test1", "name": "Instagram (Test)", "packageName": "com.burbn.instagram", "icon": "📷"],
        ["id": "test2", "name": "TikTok (Test)", "packageName": "com.zhiliaoapp.musically", "icon": "🎵"],
        ["id": "test3", "name": "YouTube (Test)", "packageName": "com.google.ios.youtube", "icon": "📺"],
      ]
    } else {
      // TEMP: Adiciona Instagram de teste para ver o ícone real
      print("🧪 [AppManager] Adding Instagram test to see real icon from App Store")
      installedApps.append([
        "id": "test-instagram",
        "name": "Instagram",
        "packageName": "com.burbn.instagram",
        "icon": "📷"
      ])
    }
    
    resolve(installedApps)
  }
  
  private func getAppIcon(bundleId: String) -> String? {
    // Tenta buscar o ícone através de recursos locais
    // Em produção, você pode usar uma API ou mapeamento local
    
    // Emoji icons como fallback
    let emojiMap: [String: String] = [
      "com.burbn.instagram": "📷",
      "com.zhiliaoapp.musically": "🎵",
      "com.google.ios.youtube": "📺",
      "com.facebook.Facebook": "👥",
      "com.atebits.Tweetie2": "🐦",
      "net.whatsapp.WhatsApp": "💬",
      "com.spotify.client": "🎧",
      "com.netflix.Netflix": "🎬",
      "com.reddit.Reddit": "🤖",
      "ph.telegra.Telegraph": "✈️",
      "com.hammerandchisel.discord": "💭",
      "pinterest": "📌",
      "com.linkedin.LinkedIn": "💼",
      "tv.twitch": "🎮",
      "com.amazon.Amazon": "📦",
      "com.google.Gmail": "📧",
      "com.google.chrome.ios": "🌐",
      "com.apple.mobilesafari": "🧭",
      "com.apple.MobileSMS": "💬",
    ]
    
    return emojiMap[bundleId]
  }
}

