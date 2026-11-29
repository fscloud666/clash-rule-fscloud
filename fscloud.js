// Sub-Store 覆写脚本 — Bob 定制版 (Mihomo / Clash)，2026-11-28 重写：去掉自动选择，新增 💱 金融平台，服务组选项统一，AI/油管/谷歌/金融平台默认节点选择，苹果/香港银行默认 DIRECT，顺序：金融平台、香港银行、苹果服务；去掉 DNS 覆写
// 改动：不再覆写 DNS，保留 Sub-Store 原来的 DNS，只改分组和规则
// 用法：上传到 GitHub 覆盖 fscloud.js 后，Sub-Store 里重新生成 Mihomo 配置，FlClash 更新订阅
// Raw 链接：https://raw.githubusercontent.com/fscloud666/clash-rule-fkbob/refs/heads/main/fscloud.js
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
      "exclude-filter": "🇭🇰|HK|Hong|hong|香港|深港|沪港|京港|港|🇹🇼|TW|TWN|Taiwan|Taipei|taiwan|台湾|台灣|台北|台中|新北|彰化|🇯🇵|JP|Japan|japan|Tokyo|tokyo|日本|东京|大阪|🇺🇸|US|USA|America|america|United States|美国|凤凰城|洛杉矶|西雅图|芝加哥|纽约|沪美|美"
    },
    {
      "name": "🤖 AI 服务",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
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
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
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
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "💱 金融平台",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "✋ 手动选择",
        "🇭🇰 香港节点",
        "🇹🇼 台湾节点",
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
        "🇯🇵 日本节点",
        "🇺🇸 美国节点",
        "🌐 其他节点",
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
      "name": "🌍 非中国",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "DIRECT",
        "REJECT"
      ]
    },
    {
      "name": "🐟 漏网之鱼",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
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
  },
  "rules": [
    "AND,((DST-PORT,3478),(GEOIP,CN)),🔒 国内服务",
    "AND,((DST-PORT,5349),(GEOIP,CN)),🔒 国内服务",
    "AND,((DST-PORT,19302-19309),(GEOIP,CN)),🔒 国内服务",
    "AND,((DST-PORT,3478),(NETWORK,UDP)),🛡️ WebRTC 防泄露",
    "AND,((DST-PORT,5349),(NETWORK,UDP)),🛡️ WebRTC 防泄露",
    "AND,((DST-PORT,19302-19309),(NETWORK,UDP)),🛡️ WebRTC 防泄露",
    "DOMAIN,agent-stores.s3.us-east-1.amazonaws.com,DIRECT",
    "DOMAIN,localhost.weixin.qq.com,DIRECT",
    "DOMAIN,dns.weixin.qq.com.cn,🔒 国内服务",
    "DOMAIN,dns.weixin.qq.com,🔒 国内服务",
    "DOMAIN,multimedia.nt.qq.com.cn,🔒 国内服务",
    "DOMAIN-SUFFIX,qlogo.cn,🔒 国内服务",
    "DOMAIN-SUFFIX,qpic.cn,🔒 国内服务",
    "DOMAIN-SUFFIX,weixin.com,🔒 国内服务",
    "IP-CIDR,119.29.29.98/31,🔒 国内服务,no-resolve",
    "DOMAIN-SUFFIX,local,🏠 私有网络",
    "DOMAIN-SUFFIX,in-addr.arpa,🏠 私有网络",
    "DOMAIN-SUFFIX,ip6.arpa,🏠 私有网络",
    "DOMAIN,dm.wo.com.cn,REJECT",
    "DOMAIN-SUFFIX,doubao.com,🔒 国内服务",
    "DOMAIN-SUFFIX,deepseek.com,🔒 国内服务",
    "DOMAIN-SUFFIX,deepseeksvc.com,🔒 国内服务",
    "DOMAIN-SUFFIX,xet.tech,🔒 国内服务",
    "DST-PORT,5223,🍏 苹果服务,tcp",
    "IP-CIDR,208.54.0.0/16,🇺🇸 美国节点,no-resolve",
    "RULE-SET,BlockHttpDNS,🧱 DNS 防泄露",
    "DOMAIN,translate.googleapis.com,📹 油管视频",
    "DOMAIN,translate-pa.googleapis.com,📹 油管视频",
    "RULE-SET,Google,🔍 谷歌服务",
    "RULE-SET,AI,🤖 AI 服务",
    "RULE-SET,YouTube,📹 油管视频",
    "RULE-SET,BiliBili,🔒 国内服务",
    "RULE-SET,Lan,🏠 私有网络",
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
    "DOMAIN-SUFFIX,binance.com,💱 金融平台",
    "DOMAIN-SUFFIX,binance.us,💱 金融平台",
    "DOMAIN-SUFFIX,okx.com,💱 金融平台",
    "DOMAIN-SUFFIX,okex.com,💱 金融平台",
    "DOMAIN-SUFFIX,oklink.com,💱 金融平台",
    "DOMAIN-SUFFIX,okxstatic.com,💱 金融平台",
    "DOMAIN-SUFFIX,okxcdn.com,💱 金融平台",
    "DOMAIN-SUFFIX,bybit.com,💱 金融平台",
    "DOMAIN-SUFFIX,bybit.biz,💱 金融平台",
    "DOMAIN-SUFFIX,byticks.com,💱 金融平台",
    "DOMAIN-SUFFIX,bytick.com,💱 金融平台",
    "DOMAIN-SUFFIX,bybit.global,💱 金融平台",
    "DOMAIN-SUFFIX,coinbase.com,💱 金融平台",
    "DOMAIN-SUFFIX,kraken.com,💱 金融平台",
    "DOMAIN-SUFFIX,bitstamp.net,💱 金融平台",
    "DOMAIN-SUFFIX,gate.io,💱 金融平台",
    "DOMAIN-SUFFIX,kucoin.com,💱 金融平台",
    "DOMAIN-SUFFIX,bitget.com,💱 金融平台",
    "DOMAIN-SUFFIX,htx.com,💱 金融平台",
    "DOMAIN-SUFFIX,huobi.com,💱 金融平台",
    "DOMAIN-SUFFIX,mexc.com,💱 金融平台",
    "DOMAIN-SUFFIX,bitmart.com,💱 金融平台",
    "RULE-SET,ApplePush,🍏 苹果服务",
    "RULE-SET,Apple,🍏 苹果服务",
    "RULE-SET,Apple_Domain,🍏 苹果服务",
    "RULE-SET,China,🔒 国内服务",
    "RULE-SET,China_Domain,🔒 国内服务",
    "RULE-SET,Global,🌍 非中国",
    "RULE-SET,Global_Domain,🌍 非中国",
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
