// src/app/combo/ComboDetailModal.tsx
// コンボの拡大表示モーダル（右上の×・枠外クリック・Escキーで閉じる）
'use client';

import { useEffect } from 'react';
import ComboSequence from './ComboSequence';
import { StepView } from './CommandIcons';
import type { ComboStep } from './types';

export interface ComboDetail {
  character_name: string;
  title: string;
  memo: string;
  steps: ComboStep[];
  counter_hit: boolean;
  after_tornado: boolean;
  damage: number | null;
}

export default function ComboDetailModal({ combo, onClose }: { combo: ComboDetail | null; onClose: () => void }) {
  // Escキーで閉じる／表示中は背面のスクロールを止める
  useEffect(() => {
    if (!combo) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [combo, onClose]);

  if (!combo) return null;

  return (
    // 枠外（背景）クリックで閉じる
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      {/* モーダル本体（中のクリックでは閉じない） */}
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1100px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0505 100%)',
          border: '2px solid rgba(220, 38, 38, 0.6)',
          borderRadius: '10px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
          padding: '28px',
          color: '#e5e7eb',
        }}
      >
        {/* 右上の×ボタン */}
        <button
          onClick={onClose}
          aria-label="閉じる"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '36px',
            height: '36px',
            background: 'rgba(0,0,0,0.6)',
            border: '1px solid rgba(220, 38, 38, 0.6)',
            borderRadius: '6px',
            color: '#fca5a5',
            fontSize: '20px',
            lineHeight: 1,
            cursor: 'pointer',
          }}
        >
          ×
        </button>

        {/* 見出し */}
        <div style={{ marginBottom: '20px', paddingRight: '48px' }}>
          <div style={{ color: '#fca5a5', fontSize: '14px', marginBottom: '4px' }}>{combo.character_name}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#ffffff', fontSize: '24px', fontWeight: 'bold' }}>{combo.title || '無題のコンボ'}</span>
            <span style={{ color: '#9ca3af', fontSize: '14px' }}>{combo.steps.length}パーツ</span>
            {combo.damage != null && (
              <span style={{ padding: '3px 10px', background: 'rgba(251, 191, 36, 0.15)', border: '1px solid rgba(251, 191, 36, 0.5)', borderRadius: '4px', color: '#fbbf24', fontSize: '14px', fontWeight: 'bold' }}>
                {combo.damage}ダメージ
              </span>
            )}
            {combo.counter_hit && (
              <span style={{ padding: '3px 10px', background: 'rgba(220, 38, 38, 0.3)', border: '1px solid rgba(220, 38, 38, 0.7)', borderRadius: '4px', color: '#fecaca', fontSize: '14px', fontWeight: 'bold' }}>
                カウンターヒット始動
              </span>
            )}
            {combo.after_tornado && <span style={{ padding: '3px 10px', background: 'rgba(59, 130, 246, 0.2)', border: '1px solid rgba(96, 165, 250, 0.6)', borderRadius: '4px', color: '#bfdbfe', fontSize: '14px', fontWeight: 'bold' }}>トルネード後</span>}
          </div>
        </div>

        {/* コンボ全体（拡大） */}
        <div style={{ padding: '18px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(185, 28, 28, 0.3)', borderRadius: '8px', marginBottom: '20px' }}>
          <ComboSequence steps={combo.steps} counterHit={combo.counter_hit} size={40} />
        </div>

        {/* 手順（1手ずつ） */}
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {combo.steps.map((step, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '10px 14px',
                background: i === 0 && combo.counter_hit ? 'rgba(220, 38, 38, 0.25)' : 'rgba(255,255,255,0.04)',
                borderRadius: '6px',
              }}
            >
              <span style={{ color: '#9ca3af', fontSize: '14px', width: '24px', flexShrink: 0 }}>{i + 1}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: '#ffffff', fontSize: '14px', marginBottom: '4px' }}>
                  {step.type === 'free' ? '自由入力' : step.moveName}
                </div>
                <StepView step={step} size={32} />
              </div>
            </li>
          ))}
        </ol>

        {combo.memo && (
          <p style={{ color: '#d1d5db', fontSize: '15px', margin: '20px 0 0', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{combo.memo}</p>
        )}
      </div>
    </div>
  );
}
