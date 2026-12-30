// Sub-Store 覆写脚本 — 定制版 (Mihomo / Clash)，2026-12-03 重排：私有网络、国内域名在最前，谷歌、人工智能、海外抖音、海外社交、油管、金融、香港银行、游戏平台在后，DNS 防泄露、WebRTC 防泄露、国外服务、漏网之鱼依次收尾，GEOIP CN 最后兜底；AI 服务改名人工智能，非中国改名国外服务；新增海外抖音、海外社交、游戏平台；BlockHttpDNS 提回最前；去掉 DNS 覆写

function main(config) {
  const override = {
  "proxy-groups": [
    {
      "name": "🚀 节点选择",
      "type": "select",
      "proxies": [
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点"
      ]
    },
    {
      "name": "✋ 手动选择",
      "type": "select",
      "proxies": [
        "DIRECT",
        "REJECT"
      ],
      "include-all": true
    },
    {
      "name": "🇭🇰 香港节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 600,
      "tolerance": 0,
      "timeout": 5,
      "include-all": true,
      "filter": "🇭🇰|HK|Hong|hong|香港|深港|沪港|京港|港"
    },
    {
      "name": "🇹🇼 台湾节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 600,
      "tolerance": 0,
      "timeout": 5,
      "include-all": true,
      "filter": "🇹🇼|TW|TWN|Taiwan|Taipei|taiwan|台湾|台灣|台北|台中|新北|彰化"
    },
    {
      "name": "🇸🇬 狮城节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 600,
      "tolerance": 0,
      "timeout": 5,
      "include-all": true,
      "filter": "🇸🇬|SG|Singapore|singapore|新加坡|狮城"
    },
    {
      "name": "🇯🇵 日本节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 600,
      "tolerance": 0,
      "timeout": 5,
      "include-all": true,
      "filter": "🇯🇵|JP|Japan|japan|Tokyo|tokyo|日本|东京|大阪"
    },
    {
      "name": "🇺🇸 美国节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 600,
      "tolerance": 0,
      "timeout": 5,
      "include-all": true,
      "filter": "🇺🇸|US|USA|America|america|United States|美国|凤凰城|洛杉矶|西雅图|芝加哥|纽约|沪美|美"
    },
    {
      "name": "🌐 其他节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 600,
      "tolerance": 0,
      "timeout": 5,
      "include-all": true,
      "exclude-filter": "🇭🇰|HK|Hong|hong|香港|深港|沪港|京港|港|🇹🇼|TW|TWN|Taiwan|Taipei|taiwan|台湾|台灣|台北|台中|新北|彰化|🇸🇬|SG|Singapore|singapore|新加坡|狮城|🇯🇵|JP|Japan|japan|Tokyo|tokyo|日本|东京|大阪|🇺🇸|US|USA|America|america|United States|美国|凤凰城|洛杉矶|西雅图|芝加哥|纽约|沪美|美"
    },
    {
      "name": "🏠 私有网络",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "REJECT"
      ]
    },
    {
      "name": "🔒 国内服务",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "REJECT"
      ]
    },
    {
      "name": "🍏 苹果服务",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "REJECT"
      ]
    },
    {
      "name": "🔍 谷歌服务",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "🤖 人工智能",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "🎵 海外抖音",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "💬 海外社交",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "📹 油管视频",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "🎮 游戏平台",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "💱 数币平台",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "🏦 香港银行",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "REJECT"
      ]
    },
    {
      "name": "🧱 DNS 防泄露",
      "type": "select",
      "proxies": [
        "REJECT",
        "🚀 节点选择",
        "DIRECT"
      ]
    },
    {
      "name": "🛡️ WebRTC 防泄露",
      "type": "select",
      "proxies": [
        "REJECT",
        "🚀 节点选择",
        "DIRECT"
      ]
    },
    {
      "name": "🌍 国外服务",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "🐟 漏网之鱼",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    }
  ],
  "rule-providers": {
    "BlockHttpDNS": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/BlockHttpDNS/BlockHttpDNS.list",
      "path": "./rules/BlockHttpDNS.list",
      "interval": 86400
    },
    "Google": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/LingJingMaster/Shadowrocket-Rules/refs/heads/main/Google.list",
      "path": "./rules/Google.list",
      "interval": 86400
    },
    "AI": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/LingJingMaster/Shadowrocket-Rules/refs/heads/main/AI.list",
      "path": "./rules/AI.list",
      "interval": 86400
    },
    "YouTube": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/YouTube/YouTube.list",
      "path": "./rules/YouTube.list",
      "interval": 86400
    },
    "BiliBili": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/BiliBili/BiliBili.list",
      "path": "./rules/BiliBili.list",
      "interval": 86400
    },
    "Lan": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/Lan/Lan.list",
      "path": "./rules/Lan.list",
      "interval": 86400
    },
    "HSBC_HK": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/LingJingMaster/Shadowrocket-Rules/refs/heads/main/HSBC_HK.list",
      "path": "./rules/HSBC_HK.list",
      "interval": 86400
    },
    "HK_Banks_Direct": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/LingJingMaster/Shadowrocket-Rules/refs/heads/main/HK_Banks_Direct.list",
      "path": "./rules/HK_Banks_Direct.list",
      "interval": 86400
    },
    "ApplePush": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/LingJingMaster/Shadowrocket-Rules/refs/heads/main/ApplePush.list",
      "path": "./rules/ApplePush.list",
      "interval": 86400
    },
    "Apple": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/LingJingMaster/Shadowrocket-Rules/refs/heads/main/Apple.list",
      "path": "./rules/Apple.list",
      "interval": 86400
    },
    "Apple_Domain": {
      "type": "http",
      "behavior": "domain",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/Apple/Apple_Domain.list",
      "path": "./rules/Apple_Domain.list",
      "interval": 86400
    },
    "China": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/China/China.list",
      "path": "./rules/China.list",
      "interval": 86400
    },
    "China_Domain": {
      "type": "http",
      "behavior": "domain",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/China/China_Domain.list",
      "path": "./rules/China_Domain.list",
      "interval": 86400
    },
    "Global": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/Global/Global.list",
      "path": "./rules/Global.list",
      "interval": 86400
    },
    "Global_Domain": {
      "type": "http",
      "behavior": "domain",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/Global/Global_Domain.list",
      "path": "./rules/Global_Domain.list",
      "interval": 86400
    }
,
    "Steam": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Steam/Steam.list",
      "path": "./rules/Steam.list",
      "interval": 86400
    },
    "Epic": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Epic/Epic.list",
      "path": "./rules/Epic.list",
      "interval": 86400
    },
    "EA": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/EA/EA.list",
      "path": "./rules/EA.list",
      "interval": 86400
    },
    "Blizzard": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Blizzard/Blizzard.list",
      "path": "./rules/Blizzard.list",
      "interval": 86400
    },
    "UBI": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/UBI/UBI.list",
      "path": "./rules/UBI.list",
      "interval": 86400
    },
    "Sony": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Sony/Sony.list",
      "path": "./rules/Sony.list",
      "interval": 86400
    },
    "Rockstar": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Rockstar/Rockstar.list",
      "path": "./rules/Rockstar.list",
      "interval": 86400
    },
    "SteamCN": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/SteamCN/SteamCN.list",
      "path": "./rules/SteamCN.list",
      "interval": 86400
    },
    "Twitter": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Twitter/Twitter.list",
      "path": "./rules/Twitter.list",
      "interval": 86400
    },
    "Facebook": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Facebook/Facebook.list",
      "path": "./rules/Facebook.list",
      "interval": 86400
    },
    "Whatsapp": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Whatsapp/Whatsapp.list",
      "path": "./rules/Whatsapp.list",
      "interval": 86400
    },
    "Telegram": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Telegram/Telegram.list",
      "path": "./rules/Telegram.list",
      "interval": 86400
    },
    "Line": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Line/Line.list",
      "path": "./rules/Line.list",
      "interval": 86400
    },
    "TikTok": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/TikTok/TikTok.list",
      "path": "./rules/TikTok.list",
      "interval": 86400
    },
    "Threads": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Threads/Threads.list",
      "path": "./rules/Threads.list",
      "interval": 86400
    },
    "Discord": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Discord/Discord.list",
      "path": "./rules/Discord.list",
      "interval": 86400
    },
    "Reddit": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Reddit/Reddit.list",
      "path": "./rules/Reddit.list",
      "interval": 86400
    },
    "Nintendo": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Nintendo/Nintendo.list",
      "path": "./rules/Nintendo.list",
      "interval": 86400
    },
    "Xbox": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Xbox/Xbox.list",
      "path": "./rules/Xbox.list",
      "interval": 86400
    },
    "Riot": {
      "type": "http",
      "behavior": "classical",
      "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Riot/Riot.list",
      "path": "./rules/Riot.list",
      "interval": 86400
    }
  },
  "rules": [
    "AND,((DST-PORT,3478),(GEOIP,CN)),🔒 国内服务",
    "AND,((DST-PORT,5349),(GEOIP,CN)),🔒 国内服务",
    "AND,((DST-PORT,19302-19309),(GEOIP,CN)),🔒 国内服务",
    "AND,((DST-PORT,3478),(NETWORK,UDP)),🛡️ WebRTC 防泄露",
    "AND,((DST-PORT,5349),(NETWORK,UDP)),🛡️ WebRTC 防泄露",
    "AND,((DST-PORT,19302-19309),(NETWORK,UDP)),🛡️ WebRTC 防泄露",
    "RULE-SET,BlockHttpDNS,🧱 DNS 防泄露",
    "DOMAIN,localhost.weixin.qq.com,DIRECT",
    "IP-CIDR,119.29.29.98/31,🔒 国内服务,no-resolve",
    "DOMAIN,dm.wo.com.cn,REJECT",
    "DOMAIN-SUFFIX,local,🏠 私有网络",
    "DOMAIN-SUFFIX,in-addr.arpa,🏠 私有网络",
    "DOMAIN-SUFFIX,ip6.arpa,🏠 私有网络",
    "RULE-SET,Lan,🏠 私有网络",
    "DOMAIN,dns.weixin.qq.com.cn,🔒 国内服务",
    "DOMAIN,dns.weixin.qq.com,🔒 国内服务",
    "DOMAIN,multimedia.nt.qq.com.cn,🔒 国内服务",
    "DOMAIN-SUFFIX,qlogo.cn,🔒 国内服务",
    "DOMAIN-SUFFIX,qpic.cn,🔒 国内服务",
    "DOMAIN-SUFFIX,weixin.com,🔒 国内服务",
    "DOMAIN-SUFFIX,doubao.com,🔒 国内服务",
    "DOMAIN-SUFFIX,deepseek.com,🔒 国内服务",
    "DOMAIN-SUFFIX,deepseeksvc.com,🔒 国内服务",
    "DOMAIN-SUFFIX,xet.tech,🔒 国内服务",
    "RULE-SET,BiliBili,🔒 国内服务",
    "RULE-SET,China,🔒 国内服务",
    "RULE-SET,China_Domain,🔒 国内服务",
    "RULE-SET,SteamCN,🔒 国内服务",
    "DST-PORT,5223,🍏 苹果服务,tcp",
    "RULE-SET,ApplePush,🍏 苹果服务",
    "RULE-SET,Apple,🍏 苹果服务",
    "RULE-SET,Apple_Domain,🍏 苹果服务",
    "RULE-SET,Google,🔍 谷歌服务",
    "DOMAIN-SUFFIX,muse.ai,🤖 人工智能",
    "DOMAIN-SUFFIX,metaaiusercontent.com,🤖 人工智能",
    "DOMAIN-SUFFIX,ecto1usercontent.com,🤖 人工智能",
    "DOMAIN-SUFFIX,meta-agents-apps.workers.dev,🤖 人工智能",
    "DOMAIN-SUFFIX,meta.ai,🤖 人工智能",
    "DOMAIN-SUFFIX,metaaivm.com,🤖 人工智能",
    "DOMAIN-SUFFIX,vibes.ai,🤖 人工智能",
    "DOMAIN-SUFFIX,llama.com,🤖 人工智能",
    "DOMAIN-SUFFIX,grok.com,🤖 人工智能",
    "DOMAIN-SUFFIX,x.ai,🤖 人工智能",
    "DOMAIN-SUFFIX,cursor.com,🤖 人工智能",
    "DOMAIN-SUFFIX,cursor.sh,🤖 人工智能",
    "DOMAIN-SUFFIX,cursorapi.com,🤖 人工智能",
    "DOMAIN-SUFFIX,cursor-cdn.com,🤖 人工智能",
    "DOMAIN-SUFFIX,windsurf.com,🤖 人工智能",
    "DOMAIN-SUFFIX,windsurf.build,🤖 人工智能",
    "DOMAIN-SUFFIX,codeium.com,🤖 人工智能",
    "DOMAIN-SUFFIX,manus.im,🤖 人工智能",
    "DOMAIN-SUFFIX,manuscdn.com,🤖 人工智能",
    "DOMAIN-SUFFIX,higgsfield.ai,🤖 人工智能",
    "DOMAIN-SUFFIX,lovable.dev,🤖 人工智能",
    "DOMAIN-SUFFIX,midjourney.com,🤖 人工智能",
    "DOMAIN-SUFFIX,suno.com,🤖 人工智能",
    "DOMAIN-SUFFIX,poe.com,🤖 人工智能",
    "DOMAIN-SUFFIX,character.ai,🤖 人工智能",
    "DOMAIN-SUFFIX,elevenlabs.io,🤖 人工智能",
    "DOMAIN-SUFFIX,runwayml.com,🤖 人工智能",
    "RULE-SET,AI,🤖 人工智能",
    "RULE-SET,TikTok,🎵 海外抖音",
    "IP-ASN,396986,🎵 海外抖音,no-resolve",
    "IP-ASN,138699,🎵 海外抖音,no-resolve",
    "RULE-SET,Twitter,💬 海外社交",
    "RULE-SET,Facebook,💬 海外社交",
    "RULE-SET,Whatsapp,💬 海外社交",
    "RULE-SET,Telegram,💬 海外社交",
    "RULE-SET,Line,💬 海外社交",
    "RULE-SET,Threads,💬 海外社交",
    "RULE-SET,Discord,💬 海外社交",
    "RULE-SET,Reddit,💬 海外社交",
    "DOMAIN-SUFFIX,threads.com,💬 海外社交",
    "DOMAIN-SUFFIX,bsky.app,💬 海外社交",
    "DOMAIN-SUFFIX,bsky.social,💬 海外社交",
    "DOMAIN-SUFFIX,bsky.network,💬 海外社交",
    "RULE-SET,YouTube,📹 油管视频",
    "DOMAIN-SUFFIX,binance.com,💱 数币平台",
    "DOMAIN-SUFFIX,binance.us,💱 数币平台",
    "DOMAIN-SUFFIX,okx.com,💱 数币平台",
    "DOMAIN-SUFFIX,okex.com,💱 数币平台",
    "DOMAIN-SUFFIX,oklink.com,💱 数币平台",
    "DOMAIN-SUFFIX,okxstatic.com,💱 数币平台",
    "DOMAIN-SUFFIX,okxcdn.com,💱 数币平台",
    "DOMAIN-SUFFIX,bybit.com,💱 数币平台",
    "DOMAIN-SUFFIX,bybit.biz,💱 数币平台",
    "DOMAIN-SUFFIX,byticks.com,💱 数币平台",
    "DOMAIN-SUFFIX,bytick.com,💱 数币平台",
    "DOMAIN-SUFFIX,bybit.global,💱 数币平台",
    "DOMAIN-SUFFIX,coinbase.com,💱 数币平台",
    "DOMAIN-SUFFIX,kraken.com,💱 数币平台",
    "DOMAIN-SUFFIX,bitstamp.net,💱 数币平台",
    "DOMAIN-SUFFIX,gate.io,💱 数币平台",
    "DOMAIN-SUFFIX,kucoin.com,💱 数币平台",
    "DOMAIN-SUFFIX,bitget.com,💱 数币平台",
    "DOMAIN-SUFFIX,htx.com,💱 数币平台",
    "DOMAIN-SUFFIX,huobi.com,💱 数币平台",
    "DOMAIN-SUFFIX,mexc.com,💱 数币平台",
    "DOMAIN-SUFFIX,bitmart.com,💱 数币平台",
    "DOMAIN-SUFFIX,hyperliquid.xyz,💱 数币平台",
    "DOMAIN-SUFFIX,polymarket.com,💱 数币平台",
    "DOMAIN-SUFFIX,bingx.com,💱 数币平台",
    "DOMAIN-SUFFIX,metamask.io,💱 数币平台",
    "DOMAIN-SUFFIX,phantom.app,💱 数币平台",
    "RULE-SET,HSBC_HK,🏦 香港银行",
    "RULE-SET,HK_Banks_Direct,🏦 香港银行",
    "DOMAIN-SUFFIX,hsbc.com.hk,🏦 香港银行",
    "DOMAIN-SUFFIX,hsbc.com,🏦 香港银行",
    "DOMAIN-SUFFIX,hsbcnet.com,🏦 香港银行",
    "DOMAIN-SUFFIX,hsbcgroup.com,🏦 香港银行",
    "DOMAIN-SUFFIX,payme.hsbc.com.hk,🏦 香港银行",
    "DOMAIN-SUFFIX,zabank.com,🏦 香港银行",
    "DOMAIN-SUFFIX,za.group,🏦 香港银行",
    "DOMAIN-SUFFIX,bank.za.group,🏦 香港银行",
    "DOMAIN-SUFFIX,alipayhk.com,🏦 香港银行",
    "DOMAIN-SUFFIX,alipay.hk,🏦 香港银行",
    "DOMAIN-SUFFIX,alipayhk.com.hk,🏦 香港银行",
    "DOMAIN-SUFFIX,antbank.hk,🏦 香港银行",
    "DOMAIN-SUFFIX,antbank.com.hk,🏦 香港银行",
    "RULE-SET,Steam,🎮 游戏平台",
    "RULE-SET,Epic,🎮 游戏平台",
    "RULE-SET,EA,🎮 游戏平台",
    "RULE-SET,Blizzard,🎮 游戏平台",
    "RULE-SET,UBI,🎮 游戏平台",
    "RULE-SET,Sony,🎮 游戏平台",
    "RULE-SET,Rockstar,🎮 游戏平台",
    "RULE-SET,Nintendo,🎮 游戏平台",
    "RULE-SET,Xbox,🎮 游戏平台",
    "RULE-SET,Riot,🎮 游戏平台",
    "RULE-SET,Global,🌍 国外服务",
    "RULE-SET,Global_Domain,🌍 国外服务",
    "GEOIP,CN,🔒 国内服务",
    "MATCH,🐟 漏网之鱼"
  ]
};
  config["proxy-groups"] = override["proxy-groups"];
  config["rule-providers"] = override["rule-providers"];
  config["rules"] = override["rules"];
  // DNS 和节点 config.proxies 不动，保留 Sub-Store 原来的
  return config;
}
async function operator(input) {
  const config = ProxyUtils.yaml.safeLoad(input.$content);
  input.$content = ProxyUtils.yaml.safeDump(await main(config));
  return input;
}
