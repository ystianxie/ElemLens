import {invoke} from '@tauri-apps/api/core';

export async function launchBrowser(python: string, browser: string, address: string): Promise<string> {
    if (!python.trim()) throw Error('请先配置脚本使用的 Python 环境');
    const match = address.trim().match(/^(?:(?:http:\/\/)?(?:127\.0\.0\.1|localhost|\[::1\]):)?(\d+)\/?$/i);
    const parsed = match ? Number(match[1]) : 0;
    const port = parsed >= 1 && parsed <= 65535 ? parsed : null;
    if (address.trim() && port === null) throw Error('请输入有效的本机调试端口');
    return invoke<string>('launch_browser', {python, browser, port});
}
