import { useEffect, useRef, type ReactNode } from 'react';
import {
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Text } from 'react-native-paper';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import { colors, fonts, spacing } from '../theme/theme';

type Props = {
  categories: readonly string[];
  activeCategory: string;
  open: boolean;
  onToggleOpen: () => void;
  onSelectCategory: (cat: string) => void;
};

const brass = { fill: '#D2A85A', edge: '#96703A', shine: '#EBD49A' };

function snapRotation(rotation: number, count: number): number {
  const step = 360 / count;
  return Math.round(rotation / step) * step || 0;
}

function bowlAtMarker(rotation: number, count: number): number {
  const index = Math.round(-rotation / (360 / count));
  return ((index % count) + count) % count;
}

function rotationForBowl(from: number, index: number, count: number): number {
  const base = -index * (360 / count);
  return base + Math.round((from - base) / 360) * 360 || 0;
}

const isAll = (cat: string) => cat.toLowerCase() === 'all';

export function ClocheExplorer({
  categories,
  activeCategory,
  open,
  onToggleOpen,
  onSelectCategory,
}: Props) {
  const { language } = useLanguage();
  const labels: Record<string, string | undefined> = strings[language].category;

  const lidLift = useRef(new Animated.Value(0)).current;
  const hover = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(lidLift, {
      toValue: open ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();

    let loop: Animated.CompositeAnimation | null = null;
    if (open) {
      hover.setValue(0);
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(hover, {
            toValue: 1,
            duration: 1400,
            useNativeDriver: true,
          }),
          Animated.timing(hover, {
            toValue: 0,
            duration: 1400,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
    } else {
      hover.stopAnimation();
      hover.setValue(0);
    }

    return () => {
      loop?.stop();
    };
  }, [open, lidLift, hover]);

  const lidTranslate = Animated.add(
    lidLift.interpolate({ inputRange: [0, 1], outputRange: [0, -64] }),
    hover.interpolate({ inputRange: [0, 1], outputRange: [0, -6] })
  );
  const lidRotate = lidLift.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-9deg'],
  });

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={onToggleOpen}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={styles.clocheButton}
      >
        {!open && <View pointerEvents="none" style={styles.plate} />}

        <Animated.View
          pointerEvents="none"
          style={[
            styles.lid,
            { transform: [{ translateY: lidTranslate }, { rotate: lidRotate }] },
          ]}
        >
          <View style={styles.lidKnob} />
        </Animated.View>

        <Text pointerEvents="none" style={styles.clocheLabel}>
          {language === 'fi' ? 'Tutki' : 'Explore'}
        </Text>
      </Pressable>

      {open && (
        <RoundTable
          categories={categories}
          activeCategory={activeCategory}
          labels={labels}
          hint={
            language === 'fi'
              ? 'Pyöritä pöytää tai napauta kulhoa'
              : 'Spin the table or tap a bowl'
          }
          onSelectCategory={onSelectCategory}
        />
      )}
    </View>
  );
}

function RoundTable({
  categories,
  activeCategory,
  labels,
  hint,
  onSelectCategory,
}: {
  categories: readonly string[];
  activeCategory: string;
  labels: Record<string, string | undefined>;
  hint: string;
  onSelectCategory: (cat: string) => void;
}) {
  const { width } = useWindowDimensions();
  const size = Math.min(width * 0.8, 320);
  const bowlSize = size * 0.26;
  const centreSize = size * 0.34;
  const rimRadius = size * 0.34;

  const allKey = categories.find(isAll);
  const rim = categories.filter((cat) => !isAll(cat));
  const count = Math.max(rim.length, 1);
  const step = 360 / count;
  const allActive = allKey !== undefined && activeCategory === allKey;

  const startRotation = -Math.max(0, rim.indexOf(activeCategory)) * step || 0;
  const rotation = useRef(new Animated.Value(startRotation)).current;
  const angleNow = useRef(startRotation);

  useEffect(() => {
    const id = rotation.addListener(({ value }) => {
      angleNow.current = value;
    });
    return () => rotation.removeListener(id);
  }, [rotation]);

  const latest = useRef({
    rim,
    allKey,
    count,
    size,
    bowlSize,
    centreSize,
    rimRadius,
    onSelectCategory,
  });
  latest.current = {
    rim,
    allKey,
    count,
    size,
    bowlSize,
    centreSize,
    rimRadius,
    onSelectCategory,
  };

  const settle = (target: number) => {
    Animated.spring(rotation, {
      toValue: target,
      useNativeDriver: true,
      speed: 7,
      bounciness: 5,
    }).start(({ finished }) => {
      if (!finished) return;
      const now = latest.current;
      const picked = now.rim[bowlAtMarker(target, now.count)];
      if (picked !== undefined) now.onSelectCategory(picked);
    });
  };
  const settleRef = useRef(settle);
  settleRef.current = settle;

  const touch = useRef({
    startX: 0,
    startY: 0,
    lastAngle: 0,
    moved: false,
    samples: [] as { time: number; rotation: number }[],
  }).current;

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onStartShouldSetPanResponderCapture: () => true,
      onMoveShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponderCapture: () => true,
      onPanResponderTerminationRequest: () => false,
      onShouldBlockNativeResponder: () => true,

      onPanResponderGrant: (event) => {
        touch.startX = event.nativeEvent.locationX;
        touch.startY = event.nativeEvent.locationY;
        touch.moved = false;
        touch.samples = [];
      },

      onPanResponderMove: (event, gesture) => {
        const half = latest.current.size / 2;
        const { locationX, locationY } = event.nativeEvent;
        const angle =
          (Math.atan2(locationY - half, locationX - half) * 180) / Math.PI;

        if (!touch.moved) {
          if (Math.hypot(gesture.dx, gesture.dy) < 6) return;
          touch.moved = true;
          touch.lastAngle = angle;
          rotation.stopAnimation();
          return;
        }

        let delta = angle - touch.lastAngle;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        touch.lastAngle = angle;
        angleNow.current += delta;
        rotation.setValue(angleNow.current);

        touch.samples.push({ time: Date.now(), rotation: angleNow.current });
        if (touch.samples.length > 6) touch.samples.shift();
      },

      onPanResponderRelease: () => {
        const now = latest.current;

        if (touch.moved) {
          const first = touch.samples[0];
          const last = touch.samples[touch.samples.length - 1];
          let carry = 0;
          if (
            first &&
            last &&
            last.time > first.time &&
            Date.now() - last.time < 80
          ) {
            const velocity =
              (last.rotation - first.rotation) / (last.time - first.time);
            carry = Math.max(-720, Math.min(720, velocity * 320));
          }
          settleRef.current(snapRotation(angleNow.current + carry, now.count));
          return;
        }

        const dx = touch.startX - now.size / 2;
        const dy = touch.startY - now.size / 2;
        const distance = Math.hypot(dx, dy);

        if (distance <= now.centreSize / 2) {
          if (now.allKey !== undefined) now.onSelectCategory(now.allKey);
          return;
        }
        if (Math.abs(distance - now.rimRadius) > now.bowlSize / 2) return;

        const fromTop = (Math.atan2(dx, -dy) * 180) / Math.PI;
        const stepNow = 360 / now.count;
        const raw = Math.round((fromTop - angleNow.current) / stepNow);
        const index = ((raw % now.count) + now.count) % now.count;
        settleRef.current(rotationForBowl(angleNow.current, index, now.count));
      },

      onPanResponderTerminate: () => {
        if (touch.moved)
          settleRef.current(snapRotation(angleNow.current, latest.current.count));
      },
    })
  ).current;

  const spin = rotation.interpolate({
    inputRange: [-360, 360],
    outputRange: ['-360deg', '360deg'],
  });

  return (
    <View style={styles.tableWrap}>
      <View style={styles.marker} />

      <View style={{ width: size, height: size }}>
        <Animated.View
          style={[
            styles.table,
            { borderRadius: size / 2, transform: [{ rotate: spin }] },
          ]}
        >
          {rim.map((cat, index) => {
            const angle = (index * step * Math.PI) / 180;
            const active = activeCategory === cat;
            return (
              <Bowl
                key={cat}
                label={labels[cat] ?? cat}
                size={bowlSize}
                left={size / 2 + rimRadius * Math.sin(angle) - bowlSize / 2}
                top={size / 2 - rimRadius * Math.cos(angle) - bowlSize / 2}
                lit={active || allActive}
                selected={active}
                rotation={rotation}
                onPress={() =>
                  settle(rotationForBowl(angleNow.current, index, count))
                }
              />
            );
          })}
        </Animated.View>

        {allKey !== undefined && (
          <Pressable
            onPress={() => onSelectCategory(allKey)}
            accessibilityRole="button"
            accessibilityState={{ selected: allActive }}
            style={[
              styles.bowl,
              {
                position: 'absolute',
                left: size / 2 - centreSize / 2,
                top: size / 2 - centreSize / 2,
                width: centreSize,
                height: centreSize,
                borderRadius: centreSize / 2,
              },
              allActive && styles.bowlLit,
            ]}
          >
            <Text
              style={[styles.bowlText, allActive && styles.bowlTextLit]}
              numberOfLines={2}
            >
              {labels[allKey] ?? allKey}
            </Text>
          </Pressable>
        )}

        <View
          {...pan.panHandlers}
          accessible={false}
          importantForAccessibility="no"
          style={StyleSheet.absoluteFill}
        />
      </View>

      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

function Bowl({
  label,
  size,
  left,
  top,
  lit,
  selected,
  rotation,
  onPress,
}: {
  label: string;
  size: number;
  left: number;
  top: number;
  lit: boolean;
  selected: boolean;
  rotation: Animated.Value;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: lit ? 1.1 : 1,
      useNativeDriver: true,
      speed: 12,
      bounciness: 10,
    }).start();
  }, [lit, scale]);

  const counterSpin = rotation.interpolate({
    inputRange: [-360, 360],
    outputRange: ['360deg', '-360deg'],
  });

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left,
        top,
        width: size,
        height: size,
        transform: [{ rotate: counterSpin }, { scale }],
      }}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        style={[
          styles.bowl,
          { width: size, height: size, borderRadius: size / 2 },
          lit && styles.bowlLit,
        ]}
      >
        <Text style={[styles.bowlText, lit && styles.bowlTextLit]} numberOfLines={2}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export function DropIn({ index, children }: { index: number; children: ReactNode }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progress.setValue(0);
    Animated.sequence([
      Animated.delay(Math.min(index, 9) * 110),
      Animated.spring(progress, {
        toValue: 1,
        useNativeDriver: true,
        speed: 8,
        bounciness: 6,
      }),
    ]).start();
  }, [index, progress]);

  return (
    <Animated.View
      style={{
        opacity: progress.interpolate({
          inputRange: [0, 0.5],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        }),
        transform: [
          {
            translateY: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [-90, 0],
            }),
          },
          {
            scale: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0.9, 1],
            }),
          },
          {
            rotate: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [index % 2 ? '3deg' : '-3deg', '0deg'],
            }),
          },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  clocheButton: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 150,
    width: 180,
  },
  plate: {
    width: 180,
    height: 18,
    borderRadius: 999,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  lid: {
    position: 'absolute',
    bottom: 12,
    width: 150,
    height: 80,
    backgroundColor: colors.red,
    borderTopLeftRadius: 75,
    borderTopRightRadius: 75,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  lidKnob: {
    position: 'absolute',
    top: -14,
    alignSelf: 'center',
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.redDark,
  },
  clocheLabel: {
    position: 'absolute',
    bottom: 26,
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.onHero,
    letterSpacing: 1,
  },
  tableWrap: {
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  marker: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.red,
    marginBottom: -6,
    zIndex: 2,
  },
  table: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: brass.fill,
    borderWidth: 6,
    borderColor: brass.edge,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 6,
  },
  bowl: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
    backgroundColor: colors.paper,
    borderWidth: 2,
    borderColor: brass.edge,
  },
  bowlLit: {
    backgroundColor: colors.red,
    borderColor: brass.shine,
  },
  bowlText: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
    color: colors.ink,
  },
  bowlTextLit: {
    color: colors.onHero,
    fontFamily: fonts.bold,
  },
  hint: {
    marginTop: spacing.md,
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.ink,
    opacity: 0.6,
  },
});